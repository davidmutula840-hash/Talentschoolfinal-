<?php

$student = $_POST['student'];
$parent = $_POST['parent'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$message = $_POST['message'];

echo "Form received successfully!";
echo "<br>Student: $student";
echo "<br>Parent: $parent";
echo "<br>Email: $email";
echo "<br>Phone: $phone";
echo "<br>Message: $message";

$mail->isSMTP();
$mail->Host       = 'smtp.gmail.com';
$mail->SMTPAuth   = true;
$mail->Username   = 'dadrisdesigners@gmail.com';
$mail->Password   = 'hmyi kkho jugg sklh';
$mail->SMTPSecure = 'tls';
$mail->Port       = 587;

?>

