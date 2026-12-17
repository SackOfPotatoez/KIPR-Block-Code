// Generates the C++ Code

const cppGenerator = new Blockly.Generator('CPP');
cppGenerator.INDENT = '    ';
const ORDER_ATOMIC = 0;
const ORDER_NOT = 4;
const ORDER_RELATIONAL = 8;
const ORDER_EQUALITY = 9;
const ORDER_AND = 13;
const ORDER_OR = 14;
const ORDER_NONE = 99;
const HAT_BLOCKS = ['func_main', 'func_new', 'global', 'drivetrain_create_2', 'drivetrain_create_4'];
cppGenerator.scrub_ = function (block, code, thisOnly) {
	if (HAT_BLOCKS.includes(block.type)) return code;
	const next = block.nextConnection && block.nextConnection.targetBlock();
	const nextCode = thisOnly ? '' : this.blockToCode(next);
	return code + nextCode;
};
cppGenerator.workspaceToCode = function (workspace) {
	this.init(workspace);
	const code = [];
	for (const block of workspace.getTopBlocks(true)) {
		if (HAT_BLOCKS.includes(block.type)) {
			code.push(this.blockToCode(block));
		}
	}
	return this.finish(code.join('\n'));
};
cppGenerator.finish = function (code) {
	return '// http://192.168.125.1:8888/\n#include <kipr/wombat.h>\n\n' + code;
};
function val(generator, block, name) {
	return generator.valueToCode(block, name, ORDER_NONE) || '0';
}
function stackBelow(generator, block) {
	const code = generator.blockToCode(block.getNextBlock());
	return code ? generator.prefixLines(code, generator.INDENT) : '';
}
function bool(generator, block, name, order) {
	return generator.valueToCode(block, name, order) || 'false';
}
const numberBlock = (block) => [String(block.getFieldValue('NUM')), ORDER_ATOMIC];
cppGenerator.forBlock['math_number'] = numberBlock;
cppGenerator.forBlock['.port'] = numberBlock;
cppGenerator.forBlock['.motor_speed'] = numberBlock;
cppGenerator.forBlock['.servo_position'] = numberBlock;
cppGenerator.forBlock['.time'] = numberBlock;

// Events
cppGenerator.forBlock['func_main'] = function (block, generator) {
	return `int main() {\n` + stackBelow(generator, block) + `    return 0;\n}\n`;
};
cppGenerator.forBlock['func_new'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	const return_type = block.getFieldValue('RETURN_TYPE');
	return `${return_type} ${name}() {\n` + stackBelow(generator, block) + `}\n`;
};
cppGenerator.forBlock['func_ref'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	return `${name}();\n`;
};
cppGenerator.forBlock['global'] = function (block, generator) {
	return generator.blockToCode(block.getNextBlock());
};
cppGenerator.forBlock['return_empty'] = function (block, generator) {
	return `return;\n`;
};
cppGenerator.forBlock['return_value'] = function (block, generator) {
	const value = val(generator, block, 'VALUE');
	return `return ${value};\n`;
};
cppGenerator.forBlock['break'] = function (block, generator) {
	return `break;\n`;
};
cppGenerator.forBlock['continue'] = function (block, generator) {
	return `continue;\n`;
};

// Motors
cppGenerator.forBlock['kipr_motor_disable'] = function (block, generator) {
	return `ao();\n`;
};
cppGenerator.forBlock['kipr_motor_drive'] = function (block, generator) {
	const port = val(generator, block, 'PORT');
	const speed = val(generator, block, 'SPEED');
	const delta = val(generator, block, 'DELTA');
	return `mrp(${port}, ${speed}, ${delta});\n`;
};
cppGenerator.forBlock['kipr_motor_wait'] = function (block, generator) {
	const port = val(generator, block, 'PORT');
	return `bmd(${port});\n`;
};
cppGenerator.forBlock['kipr_motor_check'] = function (block, generator) {
	return [`get_motor_done(${val(generator, block, 'PORT')})`, ORDER_ATOMIC];
};

// Servos
cppGenerator.forBlock['kipr_servo_enable'] = function (block, generator) {
	return `enable_servos();\n`;
};
cppGenerator.forBlock['kipr_servo_disable'] = function (block, generator) {
	return `disable_servos();\n`;
};
cppGenerator.forBlock['kipr_servo_set'] = function (block, generator) {
	const port = val(generator, block, 'PORT');
	const position = val(generator, block, 'POSITION');
	return `set_servo_position(${port}, ${position});\n`;
};
cppGenerator.forBlock['kipr_servo_get'] = function (block, generator) {
	return [`get_servo_position(${val(generator, block, 'PORT')})`, ORDER_ATOMIC];
};

// Drivetrain
cppGenerator.forBlock['drivetrain_create_2'] = function (block, generator) {
	const motors = ['L', 'R'];
	const ports = motors.map((m) => block.getFieldValue(`${m}_PORT`));
	const dirs = motors.map((m) => block.getFieldValue(`${m}_REVERSED`) === 'TRUE' ? -1 : 1);
	let code =
`const int DRIVE_PORTS[2] = {${ports.join(', ')}};
const int DRIVE_DIRS[2] = {${dirs.join(', ')}};
int DRIVE(int DIR, int SPD, int DLT) {
    mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * DIR);
    mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * DIR);
    bmd(DRIVE_PORTS[0]);
    bmd(DRIVE_PORTS[1]);
}
int TURN(int DIR, int SPD, int DLT) {
    if (DIR == -1) {
        mrp(mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * -1);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1]);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
    } else {
        mrp(mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0]);
        mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * -1);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
    } 
}
`;

	return code;
};
cppGenerator.forBlock['drivetrain_create_4'] = function (block, generator) {
	const motors = ['FL', 'FR', 'BL', 'BR'];
	const ports = motors.map((m) => block.getFieldValue(`${m}_PORT`));
	const dirs = motors.map((m) => block.getFieldValue(`${m}_REVERSED`) === 'TRUE' ? -1 : 1);
	let code =
`const int DRIVE_PORTS[4] = {${ports.join(', ')}};
const int DRIVE_DIRS[4] = {${dirs.join(', ')}};
int DRIVE(int DIR, int SPD, int DLT) {
    mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * DIR);
    mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * DIR);
    mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2] * DIR);
    mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3] * DIR);
    bmd(DRIVE_PORTS[0]);
    bmd(DRIVE_PORTS[1]);
    bmd(DRIVE_PORTS[2]);
    bmd(DRIVE_PORTS[3]);
}
int TURN(int DIR, int SPD, int DLT) {
    if (DIR == -1) {
        mrp(mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0] * -1);
        mrp(mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1] * -1);
        mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2]);
        mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3]);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
        bmd(DRIVE_PORTS[2]);
        bmd(DRIVE_PORTS[3]);
    } else {
        mrp(mrp(DRIVE_PORTS[0], SPD, DLT * DRIVE_DIRS[0]);
        mrp(mrp(DRIVE_PORTS[1], SPD, DLT * DRIVE_DIRS[1]);
        mrp(DRIVE_PORTS[2], SPD, DLT * DRIVE_DIRS[2] * -1);
        mrp(DRIVE_PORTS[3], SPD, DLT * DRIVE_DIRS[3] * -1);
        bmd(DRIVE_PORTS[0]);
        bmd(DRIVE_PORTS[1]);
        bmd(DRIVE_PORTS[2]);
        bmd(DRIVE_PORTS[3]);
    } 
}
`;
	return code;
};
cppGenerator.forBlock['drivetrain_drive'] = function (block, generator) {
	const dir = block.getFieldValue('DIR');
	const speed = val(generator, block, 'SPEED');
	const delta = val(generator, block, 'DELTA');
	return `DRIVE(${dir}, ${speed}, ${delta});\n`;
};
cppGenerator.forBlock['drivetrain_turn'] = function (block, generator) {
	const dir = block.getFieldValue('DIR');
	const speed = val(generator, block, 'SPEED');
	const delta = val(generator, block, 'DELTA');
	return `TURN(${dir}, ${speed}, ${delta});\n`;
};



// Logic
cppGenerator.forBlock['if'] = function (block, generator) {
	const condition = bool(generator, block, 'CONDITION', ORDER_NONE);
	const then = generator.statementToCode(block, 'THEN');
	return `if (${condition}) {\n${then}}\n`;
};
cppGenerator.forBlock['if_else'] = function (block, generator) {
	const condition = bool(generator, block, 'CONDITION', ORDER_NONE);
	const then = generator.statementToCode(block, 'THEN');
	const otherwise = generator.statementToCode(block, 'ELSE');
	return `if (${condition}) {\n${then}} else {\n${otherwise}}\n`;
};
cppGenerator.forBlock['while'] = function (block, generator) {
	const condition = bool(generator, block, 'CONDITION', ORDER_NONE);
	const body = generator.statementToCode(block, 'DO');
	return `while (${condition}) {\n${body}}\n`;
};
cppGenerator.forBlock['for'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	const from = val(generator, block, 'FROM');
	const to = val(generator, block, 'TO');
	const by = generator.valueToCode(block, 'BY', ORDER_NONE) || '1';
	const body = generator.statementToCode(block, 'DO');
	const compare = by.startsWith('-') ? '>' : '<';
	return `for (int ${name} = ${from}; ${name} ${compare} ${to}; ${name} += ${by}) {\n${body}}\n`;
};
cppGenerator.forBlock['compare'] = function (block, generator) {
	const op = block.getFieldValue('OP');
	const order = (op === '==' || op === '!=') ? ORDER_EQUALITY : ORDER_RELATIONAL;
	const a = generator.valueToCode(block, 'A', order) || '0';
	const b = generator.valueToCode(block, 'B', order) || '0';
	return [`${a} ${op} ${b}`, order];
};
cppGenerator.forBlock['and_or'] = function (block, generator) {
	const op = block.getFieldValue('OP');
	const order = (op === '&&') ? ORDER_AND : ORDER_OR;
	const a = bool(generator, block, 'A', order);
	const b = bool(generator, block, 'B', order);
	return [`${a} ${op} ${b}`, order];
};
cppGenerator.forBlock['not'] = function (block, generator) {
	const value = bool(generator, block, 'VALUE', ORDER_NOT);
	return [`!${value}`, ORDER_NOT];
};
cppGenerator.forBlock['boolean'] = function (block, generator) {
	return [block.getFieldValue('BOOL'), ORDER_ATOMIC];
};

// Variables
cppGenerator.forBlock['integer_declare'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	return `int ${name} = ${val(generator, block, 'VALUE')};\n`;
};
cppGenerator.forBlock['integer_set'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	return `${name} = ${val(generator, block, 'VALUE')};\n`;
};
cppGenerator.forBlock['integer_increment'] = function (block, generator) {
	const name = block.getFieldValue('NAME');
	return `${name} += ${val(generator, block, 'CHANGE')};\n`;
};
cppGenerator.forBlock['var_ref'] = function (block, generator) {
	return [block.getFieldValue('NAME'), ORDER_ATOMIC];
};

// Timing
cppGenerator.forBlock['kipr_wait'] = function (block, generator) {
	return `msleep(${val(generator, block, 'TIME')});\n`;
};
cppGenerator.forBlock['kipr_timed_stop'] = function (block, generator) {
	return `shut_down_in(${val(generator, block, 'TIME')});\n`;
};
