export function getAuthErrorMessage(error) {

    switch (error?.code) {

        case 'invalid_credentials':
        return 'E-mail ou senha incorreta'

         case 'email_not_confirmed':
      return 'Confirme seu e-mail antes de entrar.';

    case 'user_already_exists':
    case 'email_exists':
      return 'Não foi possível realizar o cadastro. Verifique seus dados.';

    case 'weak_password':
      return 'Escolha uma senha mais segura.';

    case 'over_email_send_rate_limit':
      return 'Limite de envio de e-mails atingido. Tente novamente mais tarde.';

    case 'over_request_rate_limit':
      return 'Muitas tentativas. Tente novamente mais tarde.';

    case 'email_address_invalid':
      return 'Informe um endereço de e-mail válido.';

    case 'signup_disabled':
      return 'O cadastro de novos usuários está desabilitado.';

    case 'email_address_not_authorized':
      return 'O envio de e-mail para este endereço não está autorizado.';

    default:
      return 'Não foi possível concluir a operação. Tente novamente.';
    }
}