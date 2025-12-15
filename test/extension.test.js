const assert = require('assert');

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
const vscode = require('vscode');
// const myExtension = require('../extension');

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests. yabbab ddas=dasgd');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});
	test('this test always passes', () => {
        assert.strictEqual(1, 1);
    });

	test('should uppercase selected text', async () => {
        // 1. Open a temporary document
        const doc = await vscode.workspace.openTextDocument({
            content: 'hello world',
        });
        const editor = await vscode.window.showTextDocument(doc);

        // 2. Select "hello"
        editor.selection = new vscode.Selection(
            new vscode.Position(0, 0),
            new vscode.Position(0, 5)
        );

        // 3. Run your command
        await vscode.commands.executeCommand('test-ext-dev.uppercaseSelection');

        // 4. Read updated text
        const result = doc.getText();

        // 5. Assert expected behavior
        assert.strictEqual(result, 'HELLO world');
    });
});
