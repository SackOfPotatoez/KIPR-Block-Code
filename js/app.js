// Creates the workspace. Uses `toolbox` from toolbox.js.

const fontStyle = {
	family: "'JetBrains Mono', monospace",
	weight: 'normal',
	size: 12
};
const lightTheme = Blockly.Theme.defineTheme('teamLight', {
	base: Blockly.Themes.Classic,
	fontStyle: fontStyle
});
const darkTheme = Blockly.Theme.defineTheme('teamDark', {
	base: Blockly.Themes.Classic,
	fontStyle: fontStyle,
	componentStyles: {
		workspaceBackgroundColour: '#1e1e1e',
		toolboxBackgroundColour: '#2b2b2b',
		toolboxForegroundColour: '#ffffff',
		flyoutBackgroundColour: '#333333',
		flyoutForegroundColour: '#cccccc',
		flyoutOpacity: 1,
		scrollbarColour: '#797979',
		insertionMarkerColour: '#ffffff',
		insertionMarkerOpacity: 0.3
	}
});
const GRID_LIGHT = '#ccc';
const GRID_DARK = '#555';
const workspace = Blockly.inject('blocklyDiv', {
	toolbox: toolbox,
	theme: lightTheme,
	grid: { spacing: 25, length: 3, colour: GRID_LIGHT, snap: true },
	trashcan: true
});
const themeButton = document.getElementById('themeToggle');
let isDark = false;
function applyMode(dark) {
	isDark = dark;
	document.body.classList.toggle('dark', dark);
	workspace.setTheme(dark ? darkTheme : lightTheme);
	document.querySelectorAll('pattern[id^="blocklyGridPattern"] line')
	.forEach((line) => line.setAttribute('stroke', dark ? GRID_DARK : GRID_LIGHT));
	themeButton.textContent = dark ? 'Day Mode' : 'Night Mode';
}
themeButton.addEventListener('click', () => applyMode(!isDark));
const codeOutput = document.getElementById('codeOutput');
const copyButton = document.getElementById('copyButton');
copyButton.addEventListener('click', async () => {
	try {
		await navigator.clipboard.writeText(codeOutput.textContent);
		copyButton.textContent = 'Copied!';
	} catch (error) {
		copyButton.textContent = 'Copy Failed';
	}
	setTimeout(() => { copyButton.textContent = 'Copy Code'; }, 1500);
});
function updateCode() {
	codeOutput.textContent = cppGenerator.workspaceToCode(workspace);
}
workspace.addChangeListener((event) => {
	if (event.isUiEvent) return;
	updateCode();
});
updateCode();

const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');
const loadInput = document.getElementById('loadInput');

saveButton.addEventListener('click', () => {
	const data = Blockly.serialization.workspaces.save(workspace);
	const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);

	const link = document.createElement('a');
	link.href = url;
	link.download = 'robot-program.json';
	link.click();

	setTimeout(() => URL.revokeObjectURL(url), 1000);
});

loadButton.addEventListener('click', () => {
	if (workspace.getAllBlocks().length > 0 &&
		!confirm('Loading replaces your current blocks. Continue?')) return;
	loadInput.click();
});

loadInput.addEventListener('change', () => {
	const file = loadInput.files[0];
	if (!file) return;

	const reader = new FileReader();
	reader.onload = () => {
		try {
			const data = JSON.parse(reader.result);
			if (!data.blocks) throw new Error('Not a block program');
			Blockly.serialization.workspaces.load(data, workspace);
		} catch (error) {
			alert('That file could not be loaded.');
		}
	};
	reader.readAsText(file);
	loadInput.value = '';
});