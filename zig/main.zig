// ============================================================================
// THE SCRIPTORIUM — how many copies survive, and the evercookie rule.
//
// WHY THIS IS IN ZIG (the technique citation — see docs/POLYGLOT.md)
// ============================================================================
// Persistence is probability: if each copy of a book is lost with chance p, n
// copies are all lost with chance p^n. That power is computed here in u64
// fixed point (parts per million), step by step, so the integer division is
// the same truncation everywhere; Zig makes the widths and the wrapping
// explicit, which is the point of the job. sc_respawn is the game's
// evercookie rule: while two or more copies live, a lost one regenerates
// from the others. sc_quorum is how many copies must agree before an editor
// trusts a reading ("two out of three is a vote"), and sc_drift counts how
// many bits two copies disagree in — the size of a copying error.
// ============================================================================

export fn sc_survive_ppm(n: i32, p: i32) i32 {
    if (n <= 0) return 0;
    if (p <= 0) return 1000000;
    if (p >= 1000000) return 0;
    var q: u64 = 1000000;
    var i: i32 = 0;
    while (i < n and i < 64) : (i += 1) {
        q = (q * @as(u64, @intCast(p))) / 1000000;
    }
    return 1000000 - @as(i32, @intCast(q));
}

export fn sc_respawn(living: i32, erased: i32) i32 {
    return if (living >= 2 and erased > 0) 1 else 0;
}

export fn sc_quorum(n: i32) i32 {
    if (n <= 0) return 0;
    return @divTrunc(n, 2) + 1;
}

export fn sc_drift(a: u32, b: u32) u32 {
    return @popCount(a ^ b);
}

export fn sc_reach(dx: i32, dy: i32) i32 {
    const ax: i32 = if (dx < 0) -dx else dx;
    const ay: i32 = if (dy < 0) -dy else dy;
    return ax + ay;
}
