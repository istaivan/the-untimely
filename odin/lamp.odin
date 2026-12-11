package lamp

/*
	THE LAMP — the Odometrists' courtesy lamp, in milli-units.

	WHY THIS IS IN ODIN (the technique citation — see docs/POLYGLOT.md)
	The Visitors light a lamp facing their hosts when they set out, so the hosts
	know when to expect them. Hipparchus saw it in 134 BC as a new star. These
	procedures are the lamp's plain arithmetic, written with Odin's explicit "c"
	calling convention so the exported table reads like the rule: when they get
	here at a fraction of light (lamp_eta_milli, thousandths of a year), how late
	any news from Sol is at a distance (lamp_lag_days), and whether a pulse count
	falls on the lamp's rhythm (lamp_pulse).
*/

@(export)
lamp_eta_milli :: proc "c" (ly_milli: i32, beta_milli: i32) -> i32 {
	if beta_milli <= 0 { return 0 }
	return (ly_milli * 1000) / beta_milli
}

@(export)
lamp_lag_days :: proc "c" (ly_milli: i32) -> i32 {
	l := ly_milli
	if l < 0 { l = -l }
	return (l * 36525) / 100000
}

@(export)
lamp_pulse :: proc "c" (count: i32, period: i32) -> i32 {
	if period <= 0 { return 0 }
	return (count % period) == 0 ? 1 : 0
}
