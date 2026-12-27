<?php
if (!defined('ABSPATH')) { exit; }

class DedaHub_Fee_Calculator {
    public static function estimate($base_tuition, $sst_applicable = false, $institution_type = 'private') {
        $tuition = max(0, (float) $base_tuition);
        $sst_amount = $sst_applicable ? round($tuition * 0.06, 2) : 0.0;
        $emgs_base = ($institution_type === 'public') ? 1000 : 1600;
        $eval_base = 150;
        $emgs_eval_total = round(($emgs_base + $eval_base) * 1.08, 2); // 8% Malaysian service tax

        return array(
            'tuition'         => $tuition,
            'sst_amount'      => $sst_amount,
            'emgs_eval_total' => $emgs_eval_total,
            'grand_total'     => $tuition + $sst_amount + $emgs_eval_total,
        );
    }
}
