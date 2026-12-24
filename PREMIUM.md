# Nightclass Premium em teste

Esta branch usa somente a área de testes da Stripe e o projeto gratuito nightclass-premium-test. A página de planos é exclusiva para testes com adultos. O site principal permanece independente.

## Teste local

Com o Deno instalado, execute na raiz do repositório

```sh
deno run --allow-net=127.0.0.1:4173 --allow-read=docs jsr:@std/http/file-server docs --host 127.0.0.1 --port 4173
```

Abra [a prévia](http://127.0.0.1:4173/premium.html). O endereço exato é usado tanto pelo Supabase Auth com PKCE quanto pelos retornos da Stripe. Use o e-mail de um membro da organização Supabase e abra o link no mesmo navegador. O [serviço de e-mail padrão](https://supabase.com/docs/guides/auth/auth-smtp) tem restrições de envio. Configure SMTP próprio para usuários externos.

1. Salve a chave de teste da Stripe exclusivamente como `STRIPE_TEST_KEY` em Edge Functions → Secrets no Supabase. Nunca inclua segredos em arquivos da pasta docs, em commits, em mensagens ou em capturas.
2. Escolha o plano e abra o checkout com dados de teste. Confirme o valor, a moeda e a periodicidade. Para alterar o plano com uma sessão já aberta, aguarde o prazo da reserva de 35 minutos.
3. Confira o painel após a confirmação. Importe estrelas do modo gratuito só em um dispositivo seu, conclua uma lição e confira o resultado em outro navegador. A melhor nota é mantida. A lista de erros, o som e os níveis pulados ficam locais.
4. Abra o portal e simule o cancelamento. Verifique acesso até o término do período. Ao sair, o progresso do modo gratuito deve continuar disponível.

## Implementação

- A função premium valida o token com Supabase Auth em cada requisição. O verificador JWT do gateway fica desligado para permitir a verificação no próprio código. A função não usa identificadores de usuário ou cliente enviados pelo navegador.
- A assinatura é consultada diretamente na Stripe durante o acesso ao painel e a sincronização. Não há webhook nem tarefas assíncronas. Apenas assinaturas ativas com preço conhecido e período vigente permitem consultar ou alterar estrelas na nuvem. O parâmetro de retorno do checkout não concede benefícios.
- As tabelas usam RLS e são acessíveis somente pela função de servidor. A chave pública do Supabase no navegador é intencional. O SDK de autenticação local foi empacotado com esbuild 0.28.2 a partir de @supabase/auth-js 2.121.0. Licenças em docs/js/vendor.
- A publicidade é suprimida sempre que há uma sessão local, inclusive antes do pagamento, para separar scripts publicitários das contas conectadas. Isso não é um controle de acesso.
- Os testes de regras estão em tests. Rode `deno test --allow-read=docs/js/lessons.js tests` e `deno check supabase/functions/premium/index.ts`. Ao alterar IDs de lições, atualize também lessons.json na função.

## Antes de abrir ao público

Não mescle esta branch diretamente em produção. Valide o fluxo completo em teste, revise os avisos de privacidade e o atendimento a solicitações de exclusão, configure envio de e-mail, monitoramento, limites de uso e backups. Prepare um ambiente separado com URLs HTTPS, credenciais próprias e preços e portal de produção. O código atual rejeita chaves de produção. Não conecte o banco de teste à cobrança real. A disponibilização pública e a ativação de cobranças exigem uma decisão do responsável.
