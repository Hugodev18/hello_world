<?php
$servidor = "127.0.0.1";
$porta = "3306";
$usuario = "root";
$senha = "";
$banco = "calculadoras-mbi";

try{
    $conn = new PDO("mysql:host = $servidor, $port, dbname = $banco",$usuario, $senha); // PDO->extenção do php
    $conn -> setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);

}catch(PDOException $e){
    echo "Erro de conexão:" .$e->getMessage();
    
}


?>
