/*
 * THE PUSHER PLATE — pulse propulsion in integers, checked by the compiler.
 *
 * WHY THIS IS IN D (the technique citation — see docs/POLYGLOT.md)
 * In 1949 the Quiet Sky Accord tried to ban the pulse ship: a steel plate
 * pushed by small charges going off behind it (in our world, Project Orion,
 * cancelled in 1965). D in -betterC is C with a compile-time brain: the static
 * asserts below are evaluated while compiling, so a build that disagrees with
 * the briefing's numbers does not exist. pp_pulses is how many charges a
 * velocity change costs; pp_years_milli is how long 0.388 light-years takes at
 * a fraction of light (in thousandths of a year); pp_plate_ok is whether a
 * firing rate is within what a plate of a given thickness can take.
 */
module plate;

extern (C):

private int pulses(int dv, int perPulse) @nogc nothrow pure
{
    if (dv <= 0 || perPulse <= 0) return 0;
    return (dv + perPulse - 1) / perPulse;
}
private int yearsMilli(int lyMilli, int betaMilli) @nogc nothrow pure
{
    if (betaMilli <= 0) return -1;
    return (lyMilli * 1000) / betaMilli;
}

static assert(pulses(30_000, 25) == 1200);        // 30 km/s at 25 m/s a charge
static assert(yearsMilli(388, 30) == 12_933);     // the Hem at 3% of light: 12.9 years
static assert(yearsMilli(388, 10) == 38_800);     // at 1%: 38.8 years

export int pp_pulses(int dv, int perPulse) @nogc nothrow { return pulses(dv, perPulse); }
export int pp_years_milli(int lyMilli, int betaMilli) @nogc nothrow { return yearsMilli(lyMilli, betaMilli); }
export int pp_plate_ok(int chargesPerMin, int plateMm) @nogc nothrow { return chargesPerMin * 3 <= plateMm ? 1 : 0; }
