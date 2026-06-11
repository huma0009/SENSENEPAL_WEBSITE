<?php
echo "Checking config.php content...<br><br>";

$config_file = 'config.php';

if (file_exists($config_file)) {
    echo "✅ config.php exists<br><br>";
    echo "File content:<br>";
    echo "<pre>";
    highlight_file($config_file);
    echo "</pre>";
} else {
    echo "❌ config.php NOT found in this location";
}
?>