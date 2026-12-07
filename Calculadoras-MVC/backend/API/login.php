<?php
    require '../service/db.php';

    if($_SERVER['REQUEST_METHOD'] === 'POST'){
        $email = $_POST['email'];  
        $senha = $_POST['senha'];

        $sql = "SELECT * from tb_usuarios WHERE email = :email AND senha = :senha";
        $stmt = $conn->prepare($sql);
        $stmt -> bindParam(':email',$email);
        $stmt -> bindParam(':senha',$senha);
       
        $myArray = [1,2,3];
        $lastElement = end($myArray);

        if($stmt -> rowCount() === 1){
            session_start ();//login bem sucedido, inicia asessão.
            $_SESSION['id'] = $stmt->fetchColumn(0);

            header('Location: ./home.html');
            exit();
        }else{
            $mensagem = "E-mail e/ou senha incorretos";
        }
    }



?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="keywords" content="calculadoras , media, imc, celcius, farenheit, temperatura">
    <meta name="description" content="Calculadoras para o dia a dia ">
     <link rel="stylesheet" href="./CSS/style.css">
    <title>Login</title>
</head>
<body>
    <header>
        <h1>Calculadoras Utilitárias</h1>
    </header>

    <main class="cards-containerr">
       <fieldset>
            <legend>Login</legend>
            <form action="./backend/API/login.php" class="form-grupo" method="post">

                    <div class="form-grupo">
                        <label for="nome">Nome</label>
                        <input type="text" name="#" id="nome" placeholder="ex:Jorge">
                    </div>

                    <div class="form-grupo">
                        <label for="email">E-mail</label>
                        <input type="email" name="#" id="emial" placeholder="ex:jorge111@gmail.com">
                    </div>

                    <div class="form-grupo">
                        <label for="senha">Senha</label>
                        <input type="password" name="#" id="senha" placeholder="ex: Fucapi2026">
                    </div>

                    <div class="botao">
                        <button class="login" id="btn-login">Entrar</button>
                        <button type="reset">Limpar</button>
                    </div>   
                    <p>Já fez cadastro?<a href="cadastro.html" class="cadastro">Fazer cadastro</a></p>
            </form>

            <?php
                if(isset($mensagemErro)):?>
                <p style = "color:red"> <?php echo $mensagemErro;?></p>
                <?php endif;?>
             
             
       </fieldset>
    </main>

     <footer>
        <p>&copy;2026 MBI FUCAPI-Todos os direitos reservados </p>
        <p>Victor Hugo Valente</p>
    </footer>
    
</body>
</html>