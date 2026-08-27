// SPDX-FileCopyrightText: Lukas Neubert
// SPDX-License-Identifier: MIT

import type * as vscode from 'vscode'

export function activate(_context: vscode.ExtensionContext) {
	console.log('vscode-bait activated')
}

export function deactivate() {
	// Clean up resources if needed
}
