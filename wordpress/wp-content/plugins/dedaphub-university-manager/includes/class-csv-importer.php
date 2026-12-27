<?php
if (!defined('ABSPATH')) { exit; }

class DedaHub_CSV_Importer {
    public static function validate_row($row) {
        $required = array('name', 'slug', 'university_type', 'city');
        foreach ($required as $key) {
            if (empty($row[$key])) {
                return false;
            }
        }
        return in_array($row['university_type'], array('public', 'private', 'branch_campus'), true);
    }
}
