import * as vscode from 'vscode';

import * as gotiny from 'gotiny';

export default async () => {
  const long = await vscode.window.showInputBox({
    placeHolder: 'https://amazon.com/very-long-url',
    prompt: 'Enter a long URL to shorten',
  });

  if (!long) return;

  const custom = await vscode.window.showInputBox({
    prompt: 'Enter an optional custom code',
  });

  const result = await gotiny.set({
    long,
    custom,
  });

  const actionText = 'Copy to clipboard';

  const action = await vscode.window.showQuickPick([{
    label: result[0].tiny,
    detail: actionText,
  }]);

  if (action?.detail === actionText) {
    vscode.window.showInformationMessage('Copied to clipboard');
  }
};
