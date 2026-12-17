// The toolbox is the block menu. Add a block's type here to show it.

// Helper: a number block that sits in a socket as an editable default.
const num = (n) => ({ shadow: { type: 'math_number', fields: { NUM: n } } });

const toolbox = {
	kind: 'categoryToolbox',
	contents: [
		{ kind: 'category', name: 'Events', colour: EVENT_COLOUR, contents: [
			{ kind: 'block', type: 'func_main' },
			{ kind: 'block', type: 'func_new',
				fields: {
					NAME: 'myFunc'
				}
			},
			{ kind: 'block', type: 'func_ref',
				fields: {
					NAME: 'myFunc'
				}
			},
			{ kind: 'block', type: 'global' },
			{ kind: 'block', type: 'return_empty' },
			{ kind: 'block', type: 'return_value',
				inputs: {
					VALUE: num(0)
				}
			},
			{ kind: 'block', type: 'break' },
			{ kind: 'block', type: 'continue' },
		] },


		{ kind: 'category', name: 'Motors', colour: MOTOR_COLOUR, contents: [
			{ kind: 'block', type: 'kipr_motor_disable' },
			{ kind: 'block', type: 'kipr_motor_drive',
				inputs: { 
					PORT: { shadow: { type: '.port', fields: { NUM: 0 } } },
					SPEED: { shadow: { type: '.motor_speed', fields: { NUM: 0 } } },
					DELTA: num(0) 
				}
			},
			{ kind: 'block', type: 'kipr_motor_wait',
				inputs: {
					PORT: { shadow: { type: '.port', fields: { NUM: 0 } } },
				}
			},
			{ kind: 'block', type: 'kipr_motor_check',
				inputs: {
					PORT: { shadow: { type: '.port', fields: { NUM: 0 } } },
				}
			},
		] },


		{ kind: 'category', name: 'Servos', colour: SERVO_COLOUR, contents: [
			{ kind: 'block', type: 'kipr_servo_enable' },
			{ kind: 'block', type: 'kipr_servo_disable' },
			{ kind: 'block', type: 'kipr_servo_set',
				inputs: {
					PORT: { shadow: { type: '.port', fields: { NUM: 0 } } },
					POSITION: { shadow: { type: '.servo_position', fields: { NUM: 0 } } },
				}
			},
			{ kind: 'block', type: 'kipr_servo_get',
				inputs: {
					PORT: { shadow: { type: '.port', fields: { NUM: 0 } } },
				}
			},
		] },

		{ kind: 'category', name: 'Drivetrain', colour: DRIVETRAIN_COLOUR, contents: [
			{ kind: 'block', type: 'drivetrain_create_2' },
			{ kind: 'block', type: 'drivetrain_create_4' },
			{ kind: 'block', type: 'drivetrain_drive',
				inputs: { 
					SPEED: { shadow: { type: '.motor_speed', fields: { NUM: 0 } } },
					DELTA: num(0) 
				}
			},
			{ kind: 'block', type: 'drivetrain_turn',
				inputs: { 
					SPEED: { shadow: { type: '.motor_speed', fields: { NUM: 0 } } },
					DELTA: num(0) 
				}
			},
		] },


		{ kind: 'category', name: 'Logic', colour: LOGIC_COLOUR, contents: [
			{ kind: 'block', type: 'if' },
			{ kind: 'block', type: 'if_else' },
			{ kind: 'block', type: 'while' },
			{ kind: 'block', type: 'for',
				inputs: {
					FROM: num(0),
					TO: num(10),
					BY: num(1)
				}
			},
			{ kind: 'block', type: 'compare',
				inputs: {
					A: num(0),
					B: num(0)
				}
			},
			{ kind: 'block', type: 'and_or' },
			{ kind: 'block', type: 'not' },
			{ kind: 'block', type: 'boolean' }
		] },


		{ kind: 'category', name: 'Variables', colour: VARIABLE_COLOUR, contents: [
			{ kind: 'block', type: 'integer_declare',
				fields: {
					NAME: 'myVar'
				},
				inputs: {
					VALUE: num(0)
				}
			},
			{ kind: 'block', type: 'integer_set',
				inputs: {
					VALUE: num(0)
				}
			},
			{ kind: 'block', type: 'integer_increment',
				inputs: {
					CHANGE: num(1)
				}
			},
			{ kind: 'block', type: 'var_ref' },
		] },


		{ kind: 'category', name: 'Timing', colour: TIME_COLOUR, contents: [
			{ kind: 'block', type: 'kipr_wait',
				inputs: {
					TIME: { shadow: { type: '.time', fields: { NUM: 1000 } } },
				}
			},
			{ kind: 'block', type: 'kipr_timed_stop',
				inputs: {
					TIME: { shadow: { type: '.time', fields: { NUM: 120 } } },
				}
			}
		] },
	]
};
