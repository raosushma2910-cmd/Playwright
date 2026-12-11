import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  TestCase,
  TestResult,
  TestStep,
} from '@playwright/test/reporter';

type ReportAttachment = {
  name: string;
  contentType: string;
  path?: string;
  body?: Buffer;
};

type ReportStep = {
  title: string;
  status: 'passed' | 'failed';
  duration: number;
  attachments: ReportAttachment[];
};

type ReportTest = {
  title: string;
  file: string;
  status: TestResult['status'];
  duration: number;
  attachments: ReportAttachment[];
  steps: ReportStep[];
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

function attachmentUrl(rootDir: string, attachmentPath: string): string {
  return path
    .relative(rootDir, attachmentPath)
    .split(path.sep)
    .map(encodeURIComponent)
    .join('/');
}

function reportAttachments(attachments: TestStep['attachments']): ReportAttachment[] {
  return attachments.map(({ name, contentType, path: attachmentPath, body }) => ({
    name,
    contentType,
    path: attachmentPath,
    body,
  }));
}

function renderAttachments(rootDir: string, attachments: ReportAttachment[]): string {
  return attachments.map((attachment) => {
    const url = attachment.path
      ? attachmentUrl(rootDir, attachment.path)
      : attachment.body
        ? `data:${attachment.contentType};base64,${attachment.body.toString('base64')}`
        : undefined;

    if (!url) {
      return `<span class="attachment">${escapeHtml(attachment.name)}</span>`;
    }

    const safeUrl = escapeHtml(url);
    const name = escapeHtml(attachment.name);
    const contentType = escapeHtml(attachment.contentType);

    if (attachment.contentType.startsWith('image/')) {
      return `<a class="attachment" href="${safeUrl}"><img src="${safeUrl}" alt="${name}"></a>`;
    }

    if (attachment.contentType.startsWith('video/')) {
      return `<video class="attachment" controls preload="metadata"><source src="${safeUrl}" type="${contentType}"></video>`;
    }

    return `<a class="attachment" href="${safeUrl}">${name}</a>`;
  }).join('');
}

export default class CustomReporter implements Reporter {
  private readonly tests: ReportTest[] = [];
  private rootDir = process.cwd();

  onBegin(config: FullConfig): void {
    this.rootDir = config.rootDir;
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    this.tests.push({
      title: test.titlePath().filter(Boolean).join(' › '),
      file: path.relative(this.rootDir, test.location.file),
      status: result.status,
      duration: result.duration,
      attachments: reportAttachments(result.attachments),
      steps: result.steps
        .filter((step) => step.category === 'test.step')
        .map((step) => ({
          title: step.title,
          status: step.error ? 'failed' : 'passed',
          duration: step.duration,
          attachments: reportAttachments(step.attachments),
        })),
    });
  }

  async onEnd(result: FullResult): Promise<void> {
    const counts = this.tests.reduce<Record<string, number>>((summary, test) => {
      summary[test.status] = (summary[test.status] ?? 0) + 1;
      return summary;
    }, {});

    const rows = this.tests.map((test) => {
      const attachments = renderAttachments(this.rootDir, test.attachments);
      const steps = test.steps.length
        ? `<ol class="steps">${test.steps.map((step) => `
          <li>
            <div class="step-heading">
              <span class="status ${step.status}">${escapeHtml(step.status)}</span>
              <strong>${escapeHtml(step.title)}</strong>
              <span class="muted">${(step.duration / 1000).toFixed(1)}s</span>
            </div>
            <div class="step-attachments">${renderAttachments(this.rootDir, step.attachments)}</div>
          </li>`).join('')}</ol>`
        : '';

      const statusClass = test.status.replace(/[^a-z]/gi, '');

      return `<tr>
        <td>${escapeHtml(test.title)}<small>${escapeHtml(test.file)}</small>${steps}</td>
        <td><span class="status ${statusClass}">${escapeHtml(test.status)}</span></td>
        <td>${(test.duration / 1000).toFixed(1)}s</td>
        <td class="attachments">${attachments || '<span class="muted">No attachments</span>'}</td>
      </tr>`;
    }).join('');

    const summary = Object.entries(counts)
      .map(([status, count]) => `<span class="status ${status}">${count} ${escapeHtml(status)}</span>`)
      .join('');

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Playwright Test Report</title>
  <style>
    :root { color-scheme: light; font-family: Segoe UI, sans-serif; color: #17212b; background: #f4f6f8; }
    body { margin: 0; padding: 32px; }
    main { max-width: 1200px; margin: auto; }
    h1 { margin: 0 0 8px; }
    .run-status, small, .muted { color: #687581; }
    .summary { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0; }
    .status { display: inline-block; padding: 4px 9px; border-radius: 999px; background: #e7ebef; }
    .passed { color: #146c43; background: #d9f2e5; }
    .failed, .timedOut { color: #a52834; background: #f9dfe1; }
    .skipped, .interrupted { color: #765a11; background: #fff1c7; }
    table { width: 100%; border-collapse: collapse; background: white; }
    th, td { padding: 12px; border-bottom: 1px solid #e8edf0; text-align: left; vertical-align: top; }
    th { background: #f8fafb; }
    small { display: block; margin-top: 5px; overflow-wrap: anywhere; }
    .attachments { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px; }
    .attachment img { display: block; max-width: 240px; max-height: 160px; object-fit: contain; }
    .attachment video { width: 260px; max-height: 180px; }
    .steps { margin: 14px 0 0; padding-left: 24px; }
    .steps li { padding: 8px 0; }
    .step-heading { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .step-attachments { margin-top: 8px; }
    @media (max-width: 700px) { body { padding: 16px; } table { font-size: 13px; } th, td { padding: 8px; } }
  </style>
</head>
<body>
  <main>
    <h1>Playwright Test Report</h1>
    <div class="run-status">Run status: ${escapeHtml(result.status)} · ${this.tests.length} test(s)</div>
    <div class="summary">${summary || '<span class="muted">No tests were run.</span>'}</div>
    <table>
      <thead><tr><th>Test</th><th>Status</th><th>Duration</th><th>Attachments</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="4">No tests were run.</td></tr>'}</tbody>
    </table>
  </main>
</body>
</html>`;

    const reportPath = path.join(this.rootDir, 'custom-report.html');
    await writeFile(reportPath, html, 'utf8');
    console.log(`Custom HTML report written to ${reportPath}`);
  }
}
