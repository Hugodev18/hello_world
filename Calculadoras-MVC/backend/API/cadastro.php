<?php
    include'../service/db.php';

    $nome = $_POST('nome');
    $email =$_POST('email');
    $senha =$_POST('senha');
    
try{
    $sql = "INSERT INTO tb_usuarios (nome,email,senha) VALUES(:nome,:email,:senha)";
    $stmt = $conn ->prepare($sql);
    $stmt -> bindParam(':nome',$nome);
    $stmt -> bindParam(':email',$email);
    $stmt -> bindParam(':senha',$senha);
    $stmt -> execute();

    header("Location: ./login.html");
    exit();
}catch(PDOException $e){
    echo "Erro ao cadastrar usuário:". $e->getMessage();

}

?>

