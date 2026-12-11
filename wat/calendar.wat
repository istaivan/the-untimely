;; ============================================================================
;; THE CALENDAR — Julian day numbers, the founding of Rome, Olympiads, ages.
;;
;; WHY THIS IS IN WAT (the technique citation — see docs/POLYGLOT.md)
;; ============================================================================
;; The Wrong Clock's error is a calendar error, so the calendars are written
;; by hand, one instruction at a time, where nothing can be dropped unseen.
;; cal_jdn is the proleptic Gregorian Julian Day Number (Fliegel & Van
;; Flandern's integer form); cal_auc counts years from the founding of Rome
;; (753 BC = AUC 1; 88 BC = AUC 666, as the HUD says over Rhodes); cal_olympiad
;; counts the four-year Olympiads from 776 BC; cal_age_days is how old you are
;; in days (Jonathan Evercookie: 18,074 on 7 December 2026, the scripture's
;; number). Integer division truncates toward zero, as in every twin.
;; ============================================================================
(module
  (func (export "cal_jdn") (param $y i32) (param $m i32) (param $d i32) (result i32)
    (local $a i32) (local $yy i32) (local $mm i32)
    (local.set $a (i32.div_s (i32.sub (i32.const 14) (local.get $m)) (i32.const 12)))
    (local.set $yy (i32.sub (i32.add (local.get $y) (i32.const 4800)) (local.get $a)))
    (local.set $mm (i32.sub (i32.add (local.get $m) (i32.mul (i32.const 12) (local.get $a))) (i32.const 3)))
    (i32.sub
      (i32.add
        (i32.add
          (i32.add
            (i32.add (local.get $d)
              (i32.div_s (i32.add (i32.mul (i32.const 153) (local.get $mm)) (i32.const 2)) (i32.const 5)))
            (i32.mul (i32.const 365) (local.get $yy)))
          (i32.div_s (local.get $yy) (i32.const 4)))
        (i32.sub (i32.div_s (local.get $yy) (i32.const 400)) (i32.div_s (local.get $yy) (i32.const 100))))
      (i32.const 32045)))
  (func (export "cal_auc") (param $y i32) (result i32)
    (if (result i32) (i32.lt_s (local.get $y) (i32.const 0))
      (then (i32.add (i32.const 754) (local.get $y)))
      (else (i32.add (local.get $y) (i32.const 753)))))
  (func (export "cal_olympiad") (param $y i32) (result i32)
    (local $a i32) (local $t i32)
    (local.set $a (if (result i32) (i32.lt_s (local.get $y) (i32.const 0))
      (then (i32.add (local.get $y) (i32.const 1))) (else (local.get $y))))
    (local.set $t (i32.add (local.get $a) (i32.const 775)))
    (if (result i32) (i32.lt_s (local.get $t) (i32.const 0))
      (then (i32.const 0))
      (else (i32.add (i32.div_s (local.get $t) (i32.const 4)) (i32.const 1)))))
  (func (export "cal_age_days") (param $birth i32) (param $now i32) (result i32)
    (i32.sub (local.get $now) (local.get $birth)))
)
