// THE CHRONICLER — which line is spoken, which hand wrote each leaf, and where
// the fire took the page.
//
// WHY THIS IS IN GO (the technique citation — see docs/POLYGLOT.md)
// Go's unsigned 32-bit arithmetic wraps by definition, so a deterministic
// "random" choice is the same choice on every machine that ever reads the
// Chronicle: ch_pick picks a prebuttal or a bark; ch_burn is the noise that
// decides which corners of a recovered leaf burned (the Book-of-Mazarbul look);
// ch_hand names the script a leaf was written in (Greek, Latin, Han, Arabic,
// Ottoman, copperplate, typewriter, courier log, the envelope).
package main

func chMix(x uint32) uint32 {
	x = (x ^ (x >> 16)) * 0x45D9F3B
	x = (x ^ (x >> 16)) * 0x45D9F3B
	return x ^ (x >> 16)
}

//export ch_pick
func chPick(seed, n int32) int32 {
	if n <= 0 {
		return 0
	}
	return int32(chMix(uint32(seed)+0x9E37) % uint32(n))
}

//export ch_burn
func chBurn(seed, x, y int32) int32 {
	return int32(chMix(uint32(seed)^uint32(x*73856093)^uint32(y*19349663)) & 255)
}

var hands = [13]int32{0, 1, 1, 0, 2, 3, 4, 5, 6, 6, 7, 7, 8}

//export ch_hand
func chHand(k int32) int32 {
	if k < 0 || k > 12 {
		return 0
	}
	return hands[k]
}

func main() {}
