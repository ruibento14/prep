
/* ============ Utilities ============ */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = (p='') => p + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const clone = o => JSON.parse(JSON.stringify(o));
// Word boundaries that understand accented letters (á, ç, ã…), so Portuguese words match properly.
const UB='(?:(?<=[\\p{L}\\p{N}])(?![\\p{L}\\p{N}])|(?<![\\p{L}\\p{N}])(?=[\\p{L}\\p{N}]))';
const U = re => new RegExp(re.source.replace(/\\b/g, UB), re.flags.includes('u')? re.flags : re.flags+'u');
/* ============ Language (English / Português) ============ */
// The app is written in English; when Portuguese is chosen, every piece of interface
// text is swapped for its translation as it appears on screen (see translateNode).
let LANG = (()=>{ try{ const s=localStorage.getItem('prep.lang'); if (s==='pt'||s==='en') return s; }catch(e){}
  return /^pt\b/i.test(navigator.language||'')? 'pt' : 'en'; })();
const PT = {
  // navigation & headers
  'Plan':'Plano','Recipes':'Receitas','Groceries':'Compras','Meal plan':'Plano de refeições','Settings':'Definições',
  '☁︎ Synced':'☁︎ Sincronizado','⏳ Offline':'⏳ Offline','Changes are saved on this phone and will sync when you’re back online':'As alterações ficam guardadas neste telemóvel e sincronizam quando voltares a ter ligação',
  'This week':'Esta semana','This recipe has no steps yet.':'Esta receita ainda não tem passos.','A timer is running — tap ✕ to leave cooking mode.':'Há um temporizador a contar — toca no ✕ para sair do modo cozinhar.','Time’s up!':'Tempo esgotado!','Step':'Passo','Done!':'Pronto!','Ingredients':'Ingredientes','Steps':'Passos','For':'Para','Next':'A seguir','Last step — enjoy!':'Último passo — bom apetite!','Finish':'Terminar','Tip: your screen may still dim on this browser — tap it now and then.':'Dica: neste browser o ecrã pode apagar-se — toca nele de vez em quando.','Cook mode':'Modo cozinhar','A timer is still running. Leave cooking mode?':'Ainda há um temporizador a contar. Sair do modo cozinhar?','timer started':'temporizador iniciado','Ratings':'Avaliações','Ratings aren’t set up yet — the admin needs to run the update.':'As avaliações ainda não estão ativas — o admin tem de correr a atualização.','Your rating':'A tua avaliação','Made it? Rate it':'Já fizeste? Avalia','A short comment (optional) — e.g. “made it with less salt”':'Um comentário curto (opcional) — ex.: “fiz com menos sal”','Update':'Atualizar','Send rating':'Enviar avaliação','Thanks for rating!':'Obrigado pela avaliação!','Save this week as a template':'Guardar esta semana como modelo','Reuse it later in any week with one tap.':'Reutiliza-a mais tarde em qualquer semana, com um toque.','e.g. High-protein week':'ex.: Semana proteica','Save template':'Guardar modelo','Week templates':'Modelos de semana','Put a saved week into':'Pôr uma semana guardada em','No templates yet. Plan a week you like, then tap “Save as template” on the Plan page.':'Ainda não tens modelos. Planeia uma semana de que gostes e toca em “Guardar como modelo” no Plano.','meals':'refeições','Use (replace week)':'Usar (substituir semana)','Add to week':'Juntar à semana','meals added':'refeições adicionadas','skipped (recipe deleted)':'ignoradas (receita apagada)','Replace everything planned this week?':'Substituir tudo o que está planeado nesta semana?','Template saved':'Modelo guardado','Save as template':'Guardar como modelo','Templates':'Modelos','Daily macro goals':'Metas diárias de macros','Per person, per day. The plan shows a bar for each day — green when you’re within 10% — and auto-plan picks recipes that fit.':'Por pessoa, por dia. O plano mostra uma barra em cada dia — verde quando estás a menos de 10% da meta — e o plano automático escolhe receitas que encaixam.','Calories':'Calorias','Protein':'Proteína','Carbs':'Hidratos','Fat':'Gordura','Leave a box empty to not track it. Not sure what to aim for? A doctor or nutritionist can help you set them.':'Deixa vazio o que não queres seguir. Não sabes que valores usar? Um médico ou nutricionista pode ajudar.','Save goals':'Guardar metas','Goals saved':'Metas guardadas','Macro goals':'Metas de macros','Set daily macro goals':'Definir metas diárias de macros','Goal':'Meta','change':'mudar','a day':'por dia','Using your goals':'A usar as tuas metas','protein':'proteína','Recipes without macros are picked less often.':'Receitas sem macros são escolhidas menos vezes.','and auto-plan will aim for them.':'e o plano automático tenta chegar lá.','ingredient at home is running out':'ingrediente em casa está a acabar','ingredients at home are running out':'ingredientes em casa estão a acabar','See recipes':'Ver receitas','expired':'expirado','today':'hoje','tomorrow':'amanhã','When does it go off? Prep warns you 3 days before and suggests recipes to use it.':'Quando é que se estraga? O Prep avisa-te 3 dias antes e sugere receitas para o usares.','Remove date':'Remover data','Use by (optional)':'Validade (opcional)','Separate several with commas. The date applies to everything you add now.':'Separa vários com vírgulas. A data aplica-se a tudo o que adicionares agora.','USE FIRST':'USA PRIMEIRO','Uses':'Usa','of these':'destes','you have':'tens','None of your recipes use these yet.':'Nenhuma das tuas receitas usa estes ingredientes.','Try “Create recipe” below.':'Experimenta “Criar receita” em baixo.','Contact us':'Contactar','A question, an idea, something that doesn’t work? Tell us — the admin reads every message and answers here.':'Uma dúvida, uma ideia, algo que não funciona? Diz-nos — o admin lê todas as mensagens e responde aqui.','What is it about?':'Sobre o quê?','Question':'Dúvida','Suggestion':'Sugestão','Bug':'Erro','Improvement':'Melhoria','Something else':'Outro assunto','Your message':'A tua mensagem','What happened, and what were you doing just before?':'O que aconteceu, e o que estavas a fazer antes?','Write your message here':'Escreve aqui a tua mensagem','Add a screenshot (optional)':'Juntar screenshot (opcional)','Send':'Enviar','Your messages':'As tuas mensagens','Received':'Recebida','Being looked at':'Em análise','Resolved':'Resolvida','Reply from the admin':'Resposta do admin','You haven’t sent any messages yet.':'Ainda não enviaste mensagens.','Contact isn’t set up yet — the admin needs to run the update.':'O contacto ainda não está ativo — o admin tem de correr a atualização.','Messages':'Mensagens','Couldn’t load — run the contact update in Supabase first.':'Não foi possível carregar — corre primeiro a atualização do contacto no Supabase.','Open':'Em aberto','New':'Novas','All':'Todas','Reply (the person sees it in Contact us)':'Resposta (a pessoa vê-a em Contactar)','Reply & resolve':'Responder e resolver','your message':'a tua mensagem','Nothing here.':'Nada aqui.','Marked as resolved':'Marcada como resolvida','Saved':'Guardado','Thanks! Message sent.':'Obrigado! Mensagem enviada.','Couldn’t send — try again.':'Não foi possível enviar — tenta outra vez.','Screenshot added':'Screenshot adicionado','Already planned this week':'Já planeado nesta semana','Days that already have a':'Dias que já têm','You already have':'Já tens','here — it will be added as well':'nesta refeição — vai ser adicionado na mesma','Clear search':'Limpar pesquisa','Close':'Fechar','What’s new in Prep':'Novidades no Prep','Got it — let’s go!':'Fixe, vamos lá!','What’s new':'Novidades','The admin replied to your message — see Settings → Contact us':'O admin respondeu à tua mensagem — vê em Definições → Contactar','Asking to join':'Pedidos de acesso','Invite':'Convidar','Decline':'Recusar','Asking for more invites':'Pedidos de mais convites','invites':'convites','invite':'convite','Users':'Utilizadores','Invite friends':'Convidar amigos','As the admin you can invite as many people as you like.':'Como admin, podes convidar quantas pessoas quiseres.','Prep is invite-only for now. You’ve used':'Para já, o Prep é só por convite. Já usaste','Invites aren’t set up yet — the admin needs to run the update.':'Os convites ainda não estão ativos — o admin tem de correr a atualização.','Friend’s email':'Email do amigo','They get an email with a link to join. They can sign in with that link and set a password afterwards.':'A pessoa recebe um email com um link para entrar. Depois pode criar uma password.','Your request for more invites is with the admin.':'O teu pedido de mais convites está com o admin.','You’ve used all your invites.':'Já usaste todos os teus convites.','Ask for more':'Pedir mais','Your invites':'Os teus convites','Joined':'Já entrou','Joined on':'Entrou em','Hasn’t joined yet':'Ainda não entrou','Send again':'Enviar outra vez','Ask the admin for more invites':'Pedir mais convites ao admin','That person already has an account or was already invited.':'Essa pessoa já tem conta ou já foi convidada.','Check the email address.':'Confirma o email.','Invites need the latest AI function in Supabase.':'Os convites precisam da função de IA mais recente no Supabase.','Couldn’t send the invite — try again.':'Não foi possível enviar o convite — tenta outra vez.','Choose a new password':'Escolhe uma password nova','Password':'Password','With a password you can sign in without waiting for an email code.':'Com uma password entras sem esperar pelo código no email.','New password (at least 8 characters)':'Password nova (pelo menos 8 caracteres)','Save password':'Guardar password','never':'nunca','just now':'agora mesmo','days':'dias','months':'meses','Couldn’t load — run the users update in Supabase first.':'Não foi possível carregar — corre primeiro a atualização dos utilizadores no Supabase.','Not filled in':'Por preencher','active in 7 days':'ativos em 7 dias','active in 30 days':'ativos em 30 dias','new in 30 days':'novos em 30 dias','invited person hasn’t signed in yet':'pessoa convidada ainda não entrou','invited people haven’t signed in yet':'pessoas convidadas ainda não entraram','Where they are':'Onde estão','Everyone':'Todos','active':'ativo','invited':'convidado','No location yet':'Sem localização','Phone':'Telefone','Last sign in':'Último login','Hasn’t signed in yet':'Ainda não entrou','Last activity':'Última atividade','Recipes added':'Receitas adicionadas','public':'públicas','Different recipes planned':'Receitas diferentes planeadas','Invited by':'Convidado por','Invites':'Convites','Phone (optional — only the admin sees it)':'Telefone (opcional — só o admin vê)','Create a password (optional)':'Criar password (opcional)','So you can sign in without an email code':'Para entrares sem código por email','Couldn’t save the password — try again in Settings.':'Não foi possível guardar a password — tenta outra vez nas Definições.','How many?':'Quantos?','Who would you like to invite? (optional)':'Quem gostavas de convidar? (opcional)','Send request':'Enviar pedido','Invite sent again':'Convite reenviado','Invite sent to':'Convite enviado para','Tap again':'Toca outra vez','Request sent to the admin':'Pedido enviado ao admin','Use at least 8 characters':'Usa pelo menos 8 caracteres','Password saved':'Password guardada','That password is too weak — try a longer one.':'Essa password é fraca — experimenta uma mais longa.','Couldn’t save the password — try again.':'Não foi possível guardar a password — tenta outra vez.','Continue with Google':'Continuar com Google','Check your email':'Vê o teu email','We sent a sign-in email to':'Enviámos um email para','Type the code from it below — or tap the link in the email.':'Escreve aqui o código — ou toca no link do email.','Code':'Código','Sign in':'Entrar','Back':'Voltar','Sign in with a code':'Entrar com código','We’ll email you a code — no password needed.':'Enviamos-te um código por email — sem password.','Your email':'O teu email','Email me a code':'Enviar código','Ask to join':'Pedir acesso','Prep is invite-only for now. Tell us who you are and the admin will get back to you by email.':'Para já, o Prep é só por convite. Diz-nos quem és e o admin responde-te por email.','Message (optional)':'Mensagem (opcional)','e.g. who told you about Prep':'ex.: quem te falou do Prep','Request sent':'Pedido enviado','Thanks! If the admin approves it, you’ll get an email with a link to join.':'Obrigado! Se o admin aprovar, recebes um email com um link para entrar.','Recipes, weekly meal plans and a grocery list that writes itself.':'Receitas, plano semanal e uma lista de compras que se escreve sozinha.','Forgot your password?':'Esqueceste-te da password?','or':'ou','Sign in with an email code':'Entrar com código por email','Prep is invite-only. Got an invite? Use the link in the email, or sign in with a code.':'O Prep é só por convite. Recebeste um convite? Usa o link do email ou entra com código.','Don’t have access? Ask to join':'Não tens acesso? Pede para entrar','Google sign-in isn’t available right now.':'O login com Google não está disponível agora.','Type your email first, then tap “Forgot your password?”':'Escreve primeiro o teu email e depois toca em “Esqueceste-te da password?”','If that email has an account, we sent a link to reset the password.':'Se esse email tiver conta, enviámos um link para mudar a password.','Too many emails — wait a minute and try again.':'Demasiados emails — espera um minuto e tenta outra vez.','Something went wrong — try again.':'Algo correu mal — tenta outra vez.','This email doesn’t have access yet. Ask a friend for an invite, or ask to join.':'Este email ainda não tem acesso. Pede um convite a um amigo ou pede para entrar.','Wrong email or password. Never set a password? Sign in with an email code, then create one in Settings.':'Email ou password errados. Nunca criaste password? Entra com código e cria uma nas Definições.','Open the invite email first to confirm your account.':'Abre primeiro o email do convite para confirmar a conta.','That code didn’t work — check it or request a new one.':'Esse código não funcionou — confirma-o ou pede outro.','Popular':'Populares','people made it':'pessoas fizeram','Popular recipe':'Receita popular','1 person has made it':'1 pessoa já fez','Made by':'Feita por','people':'pessoas',
  'Complete your profile':'Completa o teu perfil','Your profile':'O teu perfil','Friends see your name, city and photo on recipes and photos you share.':'Os amigos veem o teu nome, cidade e foto nas receitas e fotos que partilhas.',
  'Change photo':'Mudar foto','Add a photo (optional)':'Adicionar foto (opcional)','Remove':'Remover','Name':'Nome','Your first name':'O teu primeiro nome','Country':'País','City or state':'Cidade ou estado','e.g. Lisbon or Indiana':'ex.: Lisboa ou Indiana',
  'Continue':'Continuar','Save':'Guardar','Saving…':'A guardar…','Couldn’t upload the photo — saved without it.':'Não foi possível enviar a foto — guardado sem ela.','Couldn’t save — try again.':'Não foi possível guardar — tenta outra vez.','Profile saved':'Perfil guardado','Edit':'Editar',
  'That photo couldn’t be used — try another.':'Essa foto não pode ser usada — experimenta outra.','Reason':'Motivo','Reject photo':'Rejeitar foto','Reject recipe':'Rejeitar receita','Why? The person will see this message.':'Porquê? A pessoa vai ver esta mensagem.',
  'Write a short message (optional)':'Escreve uma mensagem curta (opcional)','Cancel':'Cancelar','Photo rejected':'Foto rejeitada','All':'Todas','Favorites':'Favoritas','Added by me':'Adicionadas por mim','Only you':'Só tu','Waiting for approval':'À espera de aprovação','Not approved':'Não aprovada',
  'Added by':'Adicionada por','Visible to everyone':'Visível para todos','Visible to everyone. If you change it, it goes back for approval.':'Visível para todos. Se a alterares, volta a precisar de aprovação.',
  'Waiting for the admin to approve it. Only you can see it for now.':'À espera que o admin a aprove. Para já, só tu a vês.','Not approved. Fix it and send it again.':'Não foi aprovada. Corrige-a e envia outra vez.',
  'Only you can see this recipe.':'Só tu vês esta receita.','Share with everyone':'Partilhar com todos','It becomes visible after the admin approves it.':'Fica visível depois de o admin aprovar.',
  'Your recipes are visible to everyone.':'As tuas receitas ficam visíveis para todos.','Sent to the admin for approval':'Enviada ao admin para aprovação','Saved — now approve it':'Guardada — agora aprova-a',
  'Add your photo':'Adicionar a tua foto','Photos from others':'Fotos de outros utilizadores','Loading…':'A carregar…','No photos yet. Made it? Add yours — it shows up once the admin approves it.':'Ainda não há fotos. Fizeste esta receita? Adiciona a tua — aparece depois de o admin aprovar.',
  'You':'Tu','A friend':'Um amigo','Use as main photo':'Usar como foto principal','Uploading…':'A enviar…','Photo added':'Foto adicionada','Photo sent — it shows up for everyone once it’s approved':'Foto enviada — aparece para todos depois de aprovada',
  'Couldn’t add the photo — try again.':'Não foi possível adicionar a foto — tenta outra vez.','Approvals':'Aprovações','Recipes and photos other people sent. Only approved ones are visible to everyone.':'Receitas e fotos enviadas por outras pessoas. Só as aprovadas ficam visíveis para todos.',
  'by':'por','ingredients':'ingredientes','Review':'Rever','Nothing waiting.':'Nada à espera.','Photos':'Fotos','Refresh':'Atualizar','servings':'porções','Approve':'Aprovar','Fix it first':'Corrigir primeiro','Reject':'Rejeitar',
  'Approved — everyone can see it now':'Aprovada — já está visível para todos','Couldn’t do that — try again.':'Não foi possível — tenta outra vez.','Tap again to reject':'Toca outra vez para rejeitar','Rejected — only its author sees it':'Rejeitada — só o autor a vê',
  'Photo approved':'Foto aprovada','Photo removed':'Foto removida','Main photo updated':'Foto principal atualizada','Refreshing…':'A atualizar…',
  'Your plans are private. Recipes you share become visible to everyone once the admin approves them.':'Os teus planos são privados. As receitas que partilhares ficam visíveis para todos depois de o admin as aprovar.','Reminders':'Lembretes','Print':'Imprimir','Nothing left to buy':'Já não falta comprar nada','Maybe at home — check':'Talvez tenhas em casa — confirma','Basics — check':'Básicos — confirma','Cooking this week':'A cozinhar esta semana','Reminders shortcut name':'Nome do atalho dos Lembretes','At home':'Em casa',
  'List what you have and Prep finds recipes you can make — or creates a new one.':'Lista o que tens e o Prep encontra receitas que podes fazer — ou cria uma nova.',
  'e.g. chicken, eggs, spinach':'ex.: frango, ovos, espinafres','Separate several with commas.':'Separa vários com vírgulas.','Nothing listed yet':'Ainda não há nada',
  'Add what’s in your fridge, pantry and freezer. After shopping, you can also add everything you ticked on the grocery list in one tap.':'Adiciona o que tens no frigorífico, na despensa e no congelador. Depois das compras, também podes adicionar tudo o que marcaste na lista de compras com um toque.',
  'Clear':'Limpar','Show more':'Ver mais','Show fewer':'Ver menos','What can I make?':'O que posso fazer?','None of your recipes use these ingredients yet. Try creating one with AI below.':'Nenhuma das tuas receitas usa estes ingredientes. Experimenta criar uma com IA em baixo.',
  'You have everything':'Tens tudo','You have':'Tens','missing':'falta','Plan it':'Planear','Create a new recipe with what I have':'Criar uma receita nova com o que tenho',
  'The AI invents a recipe from your list. You can check it and save it like any other recipe.':'A IA inventa uma receita com a tua lista. Podes revê-la e guardá-la como qualquer outra receita.',
  'Lunch/Dinner':'Almoço/Jantar','Only what I have (plus salt, oil, spices)':'Só o que tenho (mais sal, azeite, especiarias)','Create recipe':'Criar receita','Creating…':'A criar…',
  'Check it over, then save':'Revê e depois guarda','Couldn’t create a recipe — try again.':'Não foi possível criar uma receita — tenta outra vez.',
  'Put ticked items at home':'Pôr os marcados em casa','ALREADY AT HOME':'JÁ TENS EM CASA','You listed these in At home. Check you have enough.':'Listaste estes em Em casa. Confirma que tens quantidade suficiente.',
  'item added to At home':'item adicionado a Em casa','items added to At home':'itens adicionados a Em casa','Already at home':'Já está em casa','Already on the list':'Já está na lista',
  'Moved to':'Movido para','Remove everything from this section?':'Remover tudo desta secção?','Week':'Semana','Repeat for':'Repetir durante','weeks in a row':'semanas seguidas','Same days and meals every week, until':'Os mesmos dias e refeições todas as semanas, até','Added to':'Adicionado a','weeks':'semanas','Next week':'Próxima semana','Last week':'Semana passada',
  // plan
  '✨ Auto-plan':'✨ Planear','🛒 List':'🛒 Lista','meals to cook':'refeições para cozinhar','meal to cook':'refeição para cozinhar',
  'Prep day':'Dia de prep','Today':'Hoje','＋ Add meal':'＋ Adicionar refeição','Clear this week':'Limpar esta semana','Tap again to clear':'Toca outra vez para limpar',
  'Leftovers':'Sobras','↻ Swap':'↻ Trocar','Remove':'Remover','📖 View recipe':'📖 Ver receita','Meal':'Refeição',
  'Servings to cook':'Porções a cozinhar','Servings':'Porções','Servings per meal':'Porções por refeição',
  'This is leftovers from an earlier cook, so it doesn\'t add anything to the grocery list.':'São sobras de uma refeição anterior, por isso não acrescentam nada à lista de compras.',
  'WEEK TOTAL':'TOTAL DA SEMANA','· per person':'· por pessoa','Per person, one serving of each meal':'Por pessoa, uma porção de cada refeição',
  'Weekly macros appear once your recipes have estimates.':'Os macros da semana aparecem quando as receitas tiverem estimativas.',
  'Which days':'Que dias','Which meal':'Que refeição','Meal prep — cook once, eat for…':'Meal prep — cozinhar uma vez, comer durante…',
  '1 day':'1 dia','2 days':'2 dias','3 days':'3 dias','Keep meals I already planned':'Manter as refeições que já planeei',
  'Favorites come up more often, recipes from last week less often, and it mixes up tags for variety. You can swap any meal after.':'As favoritas aparecem mais vezes, as da semana passada menos, e mistura etiquetas para dar variedade. Podes trocar qualquer refeição depois.',
  'Plan my week':'Planear a minha semana','Add a few recipes first — auto-plan picks from your library.':'Adiciona algumas receitas primeiro — o planeamento escolhe a partir delas.',
  'Days':'Dias','Apple Health shortcut name':'Nome do atalho do Apple Health','Add to calendar':'Adicionar ao calendário','Apple Health':'Apple Health','Meal times':'Horas das refeições','Cooking':'Cozinhar',
  'Include cooking sessions (with the ingredients and steps)':'Incluir as sessões de cozinha (com ingredientes e passos)','Reminder 30 min before':'Lembrete 30 min antes',
  'Download calendar file':'Descarregar ficheiro de calendário','per serving':'por porção','Calendar file ready':'Ficheiro de calendário pronto','Log':'Registar',
  'iPhone: open the file and tap “Add All” to put the meals in Apple Calendar. Google Calendar: on a computer, go to Settings → Import & export → Import and choose the file. If you change the plan, download it again — events are updated, not duplicated, in Apple Calendar.':'iPhone: abre o ficheiro e toca em “Adicionar todos” para pôr as refeições no Calendário. Google Calendar: num computador, vai a Definições → Importar e exportar → Importar e escolhe o ficheiro. Se mudares o plano, descarrega outra vez — no Calendário da Apple os eventos são atualizados, não duplicados.',
  'Logs the macros of a day’s planned meals (one serving each) into Apple Health, through the Shortcuts app.':'Regista no Apple Health os macros das refeições planeadas de um dia (uma porção de cada), através da app Atalhos.',
  'No planned meals with macros this week.':'Não há refeições planeadas com macros esta semana.',
  'First time: create the “Prep Health” shortcut on your iPhone (see the guide). Log each day once, ideally at the end of the day — logging twice adds it twice.':'Da primeira vez: cria o atalho “Prep Health” no iPhone (vê o guia). Regista cada dia só uma vez, de preferência ao fim do dia — registar duas vezes soma duas vezes.','Bkfst':'Peq.-alm.','Tap the meals where you will eat it.':'Toca nas refeições em que vais comer.','already planned meals are marked •':'as já planeadas têm •',
  'Which meals':'Que refeições','How do you cook?':'Como cozinhas?','Batch cook':'Cozinhar em lote','Cook every day':'Cozinhar todos os dias','Second prep day on':'Segundo dia de prep à',
  'keeps food fresh':'a comida fica mais fresca','Different recipes this week':'Receitas diferentes esta semana','No recipes yet for':'Ainda não há receitas para',
  'Favorites come up more often and last week’s recipes less often. Batch-cooked recipes alternate between lunch and dinner so you don’t eat the same thing twice in a day. You can swap or move anything after.':'As favoritas aparecem mais vezes e as da semana passada menos. As receitas em lote alternam entre almoço e jantar para não comeres o mesmo duas vezes no mesmo dia. Depois podes trocar ou mudar qualquer refeição.','Cook':'Cozinhar','portion':'porção','portions':'porções','planned':'planeadas','Batch':'Lote','Batch cooking':'Cozinhar em lote',
  'Cook once & split':'Cozinhar uma vez e dividir','Separate meals':'Refeições separadas','Cook on':'Cozinhar em','Portions to cook':'Porções a cozinhar','recipe makes':'a receita rende',
  'Eat on':'Comer em','Portions per meal':'Porções por refeição','Pick the days you will eat it.':'Escolhe os dias em que vais comer.','of':'de','portions planned':'porções planeadas',
  'left for later':'sobram para depois','more than you will cook':'mais do que vais cozinhar','Each day is cooked separately, so each one goes on the grocery list.':'Cada dia é cozinhado à parte, por isso cada um entra na lista de compras.',
  'already planned':'já planeadas','left':'sobram','remaining portions':'porções que sobram','Add portions':'Adicionar porções','Split into days':'Dividir pelos dias',
  'Removing the cook also removes its portions.':'Ao remover o cozinhado, as porções também saem do plano.','from your batch':'do teu lote','Portions':'Porções',
  'Comes from your batch cooking, so it adds nothing extra to the grocery list.':'Vem do que cozinhaste em lote, por isso não acrescenta nada à lista de compras.',
  'Move to':'Mudar para','From your batch cooking':'Do que cozinhaste em lote','portions left':'porções por planear','Add to plan':'Adicionar ao plano','🗓️ Add to plan':'🗓️ Adicionar ao plano','All recipes':'Todas as receitas','Show all':'Mostrar todas',
  'You don\'t have any recipes yet.':'Ainda não tens receitas.','Add recipes':'Adicionar receitas','No matches.':'Sem resultados.','Search':'Pesquisar',
  // slots & meal types & days
  'Breakfast':'Pequeno-almoço','Lunch':'Almoço','Dinner':'Jantar','Snack':'Snack','Lunch/Dinner':'Almoço/Jantar',
  'Pre-workout':'Pré-treino','Dessert':'Sobremesa','Sauces':'Molhos',
  '🍳 Breakfast':'🍳 Pequeno-almoço','🍽️ Lunch/Dinner':'🍽️ Almoço/Jantar','🍎 Snack':'🍎 Snack','💪 Pre-workout':'💪 Pré-treino','🍰 Dessert':'🍰 Sobremesa','🥣 Sauces':'🥣 Molhos',
  // recipes
  'All':'Todas','All tags':'Todas as etiquetas','★ Favorites':'★ Favoritas','Search recipes or ingredients':'Pesquisar receitas ou ingredientes',
  '＋ New recipe':'＋ Nova receita','✨ Import':'✨ Importar','My recipes':'As minhas receitas','📚 Shared book':'📚 Livro partilhado',
  'No recipes yet':'Ainda não há receitas','Add 6 starter recipes':'Adicionar 6 receitas de exemplo',
  'Add your own, paste one from a website or a video caption, or start with a few meal-prep friendly ones.':'Adiciona as tuas, cola uma de um site ou da legenda de um vídeo, ou começa com algumas ideais para meal prep.',
  'No recipes match.':'Nenhuma receita encontrada.','✨ Estimate all':'✨ Estimar todas','servings':'porções','serv.':'porç.',
  '☆ Favorite':'☆ Favorita','★ Favorite':'★ Favorita','✏️ Edit':'✏️ Editar','📋 Copy':'📋 Copiar','📚 Share to book':'📚 Partilhar no livro','📚 In book · remove':'📚 No livro · remover',
  'Ingredients':'Ingredientes','Steps':'Passos','Notes':'Notas','Tap a step to mark it done.':'Toca num passo para o marcar como feito.',
  'Original source ↗':'Fonte original ↗','Delete recipe':'Apagar receita','Yes, delete':'Sim, apagar','Keep it':'Manter',
  'No ingredients yet.':'Ainda sem ingredientes.','No ingredients listed.':'Sem ingredientes.',
  'Macros per serving':'Macros por porção','✨ Estimate':'✨ Estimar','Estimate':'Estimar','Estimating macros from the ingredients…':'A estimar os macros a partir dos ingredientes…',
  'KCAL':'KCAL','PROTEIN':'PROTEÍNA','CARBS':'HIDRATOS','FAT':'GORDURA','How it was estimated':'Como foi estimado',
  'Whole recipe totals, before dividing by servings.':'Totais da receita inteira, antes de dividir pelas porções.',
  'Ingredients changed since this estimate.':'Os ingredientes mudaram desde esta estimativa.','Recalculate':'Recalcular','Update estimate':'Atualizar estimativa',
  '📕 From an ebook — kept private':'📕 De um ebook — fica privada','Show original':'Ver original','Show translation':'Ver tradução','Translating…':'A traduzir…',
  // editor
  'New recipe':'Nova receita','Edit recipe':'Editar receita','Photo of the finished dish':'Foto do prato final','Add photo':'Adicionar foto','Change photo':'Mudar foto',
  'Title':'Título','Emoji':'Emoji','Time (min)':'Tempo (min)','Meal type (pick one or more)':'Tipo de refeição (escolhe um ou mais)',
  'Tags (comma separated)':'Etiquetas (separadas por vírgulas)','Ingredients — one per line':'Ingredientes — um por linha','Steps — one per line':'Passos — um por linha',
  'Source link':'Link da fonte','Save recipe':'Guardar receita','Saving…':'A guardar…','Cancel':'Cancelar',
  'e.g. Lemon garlic chicken bowls':'ex.: Frango com arroz e limão','chicken, high protein, quick':'frango, alta proteína, rápido',
  // import
  'Import a recipe':'Importar uma receita','From a recipe website':'De um site de receitas','https://… paste the recipe page link':'https://… cola o link da receita',
  'Import':'Importar','Or paste the recipe text':'Ou cola o texto da receita','Paste the recipe here…':'Cola a receita aqui…','Screenshot (optional)':'Captura de ecrã (opcional)',
  '✨ Read it with AI':'✨ Ler com IA','Quick parse (no AI)':'Leitura rápida (sem IA)',"You'll see the recipe in the editor to check before saving.":'Vais ver a receita no editor para confirmares antes de guardar.',
  // shared book
  'Everyone':'Todos','Mine':'Minhas','↻ Refresh':'↻ Atualizar','Refreshing…':'A atualizar…','Try again':'Tentar outra vez',
  'Recipes everyone using Prep has shared. Tap one to save a copy to your recipes. To add yours, open one of your recipes and tap':'Receitas que toda a gente no Prep partilhou. Toca numa para guardar uma cópia. Para adicionares as tuas, abre uma receita tua e toca em',
  'Share to book':'Partilhar no livro','Nothing shared yet':'Ainda nada partilhado','Be the first — open a recipe and tap “Share to book”.':'Sê o primeiro — abre uma receita e toca em “Partilhar no livro”.',
  'Go to my recipes':'Ir para as minhas receitas','No shared recipes match.':'Nenhuma receita partilhada encontrada.','Loading the shared book…':'A carregar o livro partilhado…',
  '＋ Save to my recipes':'＋ Guardar nas minhas receitas','✓ Saved · open':'✓ Guardada · abrir','Open my recipe':'Abrir a minha receita','Remove from book':'Remover do livro','Tap again to remove':'Toca outra vez para remover',
  // groceries
  'Nothing planned this week':'Nada planeado esta semana','Plan some meals and your list writes itself.':'Planeia algumas refeições e a lista faz-se sozinha.','Go to plan':'Ir para o plano',
  '📋 Copy list':'📋 Copiar lista','Hide checked':'Esconder marcados','Show checked':'Mostrar marcados','Uncheck all':'Desmarcar tudo',
  'EXTRAS':'EXTRAS','PROBABLY ALREADY HAVE ▾':'PROVAVELMENTE JÁ TENS ▾','Add something else (e.g. paper towels)':'Adicionar outra coisa (ex.: papel de cozinha)','Add':'Adicionar',
  'Produce':'Frutas e legumes','Meat & Seafood':'Talho e peixaria','Dairy & Eggs':'Laticínios e ovos','Bakery':'Padaria','Pantry':'Mercearia','Spices & Seasonings':'Especiarias e temperos','Frozen':'Congelados','Other':'Outros',
  // settings & account
  'Your name (shown on recipes you share)':'O teu nome (aparece nas receitas que partilhas)','Week starts on (your meal prep day)':'A semana começa à (o teu dia de meal prep)',
  'Default servings per meal':'Porções por refeição (padrão)','Staples you always have (hidden from the main list)':'Básicos que tens sempre (escondidos da lista)',
  'Language':'Idioma','Save':'Guardar','Account':'Conta','Signed in as':'Sessão iniciada como','Sign out':'Terminar sessão','Backup':'Cópia de segurança',
  '📋 Copy backup':'📋 Copiar cópia de segurança','Paste a backup':'Colar uma cópia','📁 Import a file':'📁 Importar ficheiro','Paste backup text':'Cola aqui a cópia de segurança',
  "Copy all your data as text, or paste a backup (it's added to what you have). This also moves recipes over from the Claude version of Prep.":'Copia todos os teus dados como texto, ou cola uma cópia (é adicionada ao que já tens). Também serve para trazer receitas da versão Claude do Prep.',
  'Welcome to Prep 👋':'Bem-vindo ao Prep 👋','What should friends see as your name on recipes you share?':'Que nome devem os teus amigos ver nas receitas que partilhas?','Your first name':'O teu primeiro nome','Continue':'Continuar',
  // sign-in
  'Recipes, weekly meal plans and a grocery list that writes itself.':'Receitas, planos semanais e uma lista de compras que se faz sozinha.','Your email':'O teu email',
  'Email me a sign-in code':'Envia-me um código de acesso','No password needed. New here? This also creates your account.':'Não precisas de palavra-passe. É a primeira vez? Isto também cria a tua conta.',
  'Check your email':'Vê o teu email','We sent a sign-in email to':'Enviámos um email de acesso para','. Type the code from it below — or tap the link in the email.':'. Escreve o código que vem nele — ou toca no link do email.','Code':'Código','Sign in':'Entrar','Use a different email':'Usar outro email',
  // misc
  'Copy this':'Copia isto','Select all and copy.':'Seleciona tudo e copia.','Almost there':'Quase lá',
  // toasts
  'Saved':'Guardado','Deleted':'Apagada','Settings saved':'Definições guardadas','Week cleared':'Semana limpa','Added to your plan':'Adicionada ao plano','Pick a day':'Escolhe um dia',
  'Pick at least one day.':'Escolhe pelo menos um dia.','Add more recipes to swap.':'Adiciona mais receitas para poderes trocar.','Added 6 recipes':'6 receitas adicionadas',
  'Check it over, then save':'Confirma e depois guarda','Give it a title':'Dá-lhe um título','Paste a recipe first':'Cola primeiro uma receita','Paste a recipe or add a screenshot':'Cola uma receita ou adiciona uma captura',
  'Paste a full link starting with https://':'Cola o link completo, a começar por https://','Shared — friends can see it in the book':'Partilhada — os amigos já a veem no livro',
  'Removed from the shared book':'Removida do livro partilhado','Removed from the book':'Removida do livro','Saved to your recipes':'Guardada nas tuas receitas',
  'Removed, along with its leftovers':'Removida, juntamente com as sobras','Macros estimated':'Macros estimados','Couldn’t remove it.':'Não foi possível remover.',
  'Saved — the shared book has the update':'Guardada — o livro partilhado também foi atualizado','That doesn’t look like a backup.':'Isso não parece uma cópia de segurança.',
  'Couldn’t reach the server. Check your connection.':'Sem ligação ao servidor. Verifica a internet.','Couldn’t estimate macros. Try again.':'Não foi possível estimar os macros. Tenta outra vez.',
  'Couldn’t upload the photo — saved without it.':'Não foi possível enviar a foto — guardada sem ela.','Couldn’t save your name — try again in Settings.':'Não foi possível guardar o nome — tenta nas Definições.',
  'That photo couldn’t be used — try another.':'Essa foto não pode ser usada — tenta outra.','That photo couldn’t be read — try a JPG or PNG.':'Não foi possível ler essa foto — tenta um JPG ou PNG.',
  'The free daily AI limit was reached — it resets at 3 AM Eastern.':'Atingiste o limite diário gratuito da IA — renova às 3h da manhã (hora de Indiana).',
  'The free AI limit was reached — try again in a few minutes.':'Atingiste o limite gratuito da IA — tenta daqui a uns minutos.','AI isn’t set up yet (missing Gemini key).':'A IA ainda não está configurada (falta a chave Gemini).',
  'Couldn’t read a recipe from that. Try Quick parse.':'Não consegui ler uma receita daí. Tenta a leitura rápida.','Couldn’t find a recipe on that page. Try pasting the text instead.':'Não encontrei uma receita nessa página. Tenta colar o texto.',
  'Too many emails — wait a minute and try again.':'Demasiados emails — espera um minuto e tenta outra vez.','That code didn’t work — check it or request a new one.':'Esse código não funcionou — confirma ou pede um novo.',
  'Something went wrong — try again.':'Algo correu mal — tenta outra vez.','Copied':'Copiado','Recipe copied — paste it to a friend':'Receita copiada — cola-a a um amigo',
  'List copied — paste it into Notes or a text':'Lista copiada — cola-a nas Notas ou numa mensagem','Backup copied':'Cópia de segurança copiada',
  'This device is out of space — remove some photos.':'Este dispositivo está sem espaço — remove algumas fotos.',
};
// Dynamic phrases: [regex, replacement]
const PT_RX = [
  [/^In (\d+) weeks$/, 'Daqui a $1 semanas'], [/^(\d+) weeks ago$/, 'Há $1 semanas'],
  [/^(\d+) servings · (\d+)\/7 days planned$/, '$1 porções · $2/7 dias planeados'],
  [/^Cooking (\d+) meals?$/, (m,n)=>`A cozinhar ${n} refeiç${n==='1'?'ão':'ões'}`],
  [/^(\d+)\/(\d+) in cart ▾$/, '$1/$2 no carrinho ▾'],
  [/^(\d+) recipes? without macros$/, (m,n)=>`${n} receita${n==='1'?'':'s'} sem macros`],
  [/^(\d+) meals?$/, (m,n)=>`${n} refeiç${n==='1'?'ão':'ões'}`],
  [/^(\d+) recipes$/, '$1 receitas'],
  [/^My recipes · (\d+)$/, 'As minhas receitas · $1'], [/^📚 Shared book · (\d+)$/, '📚 Livro partilhado · $1'],
  [/^Add to (\w+) (\d+)$/, (m,d,n)=>`Adicionar a ${tr(d)} ${n}`],
  [/^✨ Auto-plan (.+)$/, '✨ Planear $1'], [/^Add “(.+)”$/, 'Adicionar “$1”'],
  [/^Only (.+)$/, (m,t)=>`Só ${tr(t.charAt(0).toUpperCase()+t.slice(1)).toLowerCase()}`],
  [/^(.+) recipes · (\d+)$/, (m,t,n)=>`${tr(t)} · ${n}`],
  [/^by ([^·]+?)( · .*)?$/, (m,w,rest)=>`por ${w.trim()==='you'?'ti':w.trim()}${rest? ' · '+tr(rest.replace(/^ · /,'')) : ''}`],
  [/^Saved from (.+)'s shared recipes\.$/, (m,w)=>`Guardada das receitas partilhadas de ${w==='you'?'ti':w}.`],
  [/^Per serving \(recipe makes (\d+)\) · fiber (\d+)g · estimated from the ingredients, so treat it as a ballpark\.$/, 'Por porção (a receita rende $1) · fibra $2g · estimado a partir dos ingredientes, por isso é um valor aproximado.'],
  [/^Per serving \(recipe makes (.+)\) · fiber (\d+)g · estimated from the ingredients\.$/, 'Por porção (a receita rende $1) · fibra $2g · estimado a partir dos ingredientes.'],
  [/^Average per planned day \((\d+)\):$/, 'Média por dia planeado ($1):'],
  [/^(.+) kcal · (\d+)g protein · (\d+)g carbs · (\d+)g fat$/, '$1 kcal · $2g proteína · $3g hidratos · $4g gordura'],
  [/^(.+) kcal · (\d+)g protein(.*)$/, '$1 kcal · $2g proteína$3'],
  [/^\.\s*Counts one serving of every meal, leftovers included(.*)\.$/, (m,rest)=>'. Conta uma porção de cada refeição, sobras incluídas'+rest.replace(/ · (\d+) meals? without macros not counted/, (x,n)=>` · ${n} sem macros não contadas`)+'.'],
  [/^Counts one serving of every meal, leftovers included(.*)\.$/, (m,rest)=>'Conta uma porção de cada refeição, sobras incluídas'+rest.replace(/ · (\d+) meals? without macros not counted/, (x,n)=>` · ${n} sem macros não contadas`)+'.'],
  [/^Imported (\d+) recipes?$/, (m,n)=>`${n} receita${n==='1'?'':'s'} importada${n==='1'?'':'s'}`],
  [/^Importing… ?(\d*)$/, 'A importar… $1'],
  [/^Planned (\d+) meals? 🎉$/, (m,n)=>`${n} refeiç${n==='1'?'ão planeada':'ões planeadas'} 🎉`],
  [/^Swapped for (.+)$/, 'Trocada por $1'],
  [/^Those days already have a (.+)\.$/, (m,s)=>`Esses dias já têm ${tr(s.charAt(0).toUpperCase()+s.slice(1)).toLowerCase()}.`],
  [/^No (.+) recipes yet — using all recipes\.$/, (m,t)=>`Ainda não há receitas de ${tr(t.charAt(0).toUpperCase()+t.slice(1)).toLowerCase()} — a usar todas.`],
  [/^Estimating (\d+) of (\d+)…$/, 'A estimar $1 de $2…'],
  [/^(\d+) min · (\d+) servings$/, '$1 min · $2 porções'],
  [/^Add “(.+)”$/, 'Adicionar “$1”'],
  [/^(\d+) servings?$/, (m,n)=>`${n} porç${n==='1'?'ão':'ões'}`],
  [/^Per serving \(recipe makes (.+)\)\.$/, 'Por porção (a receita rende $1).'],
  [/^([^·]+?) · (.+)$/, (m,a,b)=>{ const x=tr(a.trim()), y=tr(b); return (x!==a.trim()||y!==b)? `${x} · ${y}` : m; }],
];
const PT_LC = {}; for (const k in PT) PT_LC[k.toLowerCase()] = PT[k];
function tr(s){
  if (LANG!=='pt' || s==null) return s;
  const str=String(s); const core=str.trim(); if (!core) return str;
  let out = PT[core] ?? PT_LC[core.toLowerCase()];
  if (out!=null && core===core.toUpperCase() && /[A-Z]/.test(core)) out=out.toUpperCase();
  if (out==null){
    for (const [re,rep] of PT_RX){ if (re.test(core)){ const v=core.replace(re, rep); if (v!==core){ out=v; break; } } }
  }
  if (out==null) return str;
  return str.replace(core, out);
}
// Translate interface text as it is drawn. Elements marked data-notr (recipe content) are left alone.
function translateNode(root){
  if (LANG!=='pt' || !root) return;
  if (root.nodeType===3){ const p=root.parentElement; if (p && !p.closest('[data-notr]') && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)){ const v=tr(root.nodeValue); if (v!==root.nodeValue) root.nodeValue=v; } return; }
  if (root.nodeType!==1 || root.closest('[data-notr]')) return;
  for (const a of ['placeholder','title','aria-label']){ if (root.hasAttribute && root.hasAttribute(a)){ const v=tr(root.getAttribute(a)); if (v!==root.getAttribute(a)) root.setAttribute(a,v); } }
  if (root.tagName==='OPTION'){ const v=tr(root.textContent); if (v!==root.textContent) root.textContent=v; return; }
  const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT, { acceptNode:n=> n.nodeType===1 && n.hasAttribute('data-notr')? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  let n; const els=[];
  while ((n=w.nextNode())){ if (n.nodeType===3) translateNode(n); else els.push(n); }
  for (const el of els) for (const a of ['placeholder','title','aria-label']) if (el.hasAttribute(a)){ const v=tr(el.getAttribute(a)); if (v!==el.getAttribute(a)) el.setAttribute(a,v); }
}
new MutationObserver(list=>{ if (LANG!=='pt') return;
  for (const m of list){
    if (m.type==='characterData') translateNode(m.target);
    else m.addedNodes.forEach(n=>translateNode(n));
  }
}).observe(document.documentElement, { childList:true, subtree:true, characterData:true });
function setLang(l){
  LANG = l==='pt'? 'pt':'en'; try{ localStorage.setItem('prep.lang', LANG); }catch(e){}
  document.documentElement.lang = LANG==='pt'? 'pt-PT':'en';
  DOW = LANG==='pt'? ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'] : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  DOW_LONG = LANG==='pt'? ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'] : ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  DAYS = DOW.slice(WS).concat(DOW.slice(0,WS));
}

let DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
let DOW_LONG = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let WS = 0; // week start day (0=Sunday), the meal prep day
let DAYS = DOW.slice(WS).concat(DOW.slice(0,WS));
const SLOTS = ['Breakfast','Lunch','Dinner','Snack'];
const MEAL_TYPES = [['breakfast','Breakfast','🍳'],['main','Lunch/Dinner','🍽️'],['snack','Snack','🍎'],['preworkout','Pre-workout','💪'],['dessert','Dessert','🍰'],['sauce','Sauces','🥣']];
// A recipe's meal types: what the user picked, else a guess from its tags/title.
function mealTypes(r){
  if (r && Array.isArray(r.meal) && r.meal.length) return r.meal.filter(m=>MEAL_TYPES.some(t=>t[0]===m));
  const s=((r&&r.tags)||[]).join(' ').toLowerCase()+' '+String((r&&r.title)||'').toLowerCase();
  if (/breakfast|brunch|oats|porridge|granola|pancake|waffle|omelet|smoothie bowl|pequeno-almo|panqueca|papa de aveia/.test(s)) return ['breakfast'];
  if (/pre-?workout|pré-treino|pre-treino/.test(s)) return ['preworkout'];
  if (/dessert|sobremesa|cake\b|bolo\b|brownie|cheesecake|pudding|mousse/.test(s)) return ['dessert'];
  if (/\bsauce\b|dressing|molho|maionese|guacamole|calda/.test(s)) return ['sauce'];
  if (/snack|energy ball|bites|bar\b|dip\b|muffin|cookie|bolacha|lanche/.test(s)) return ['snack'];
  return ['main'];
}
function slotType(slot){ return slot==='Breakfast'? 'breakfast' : slot==='Snack'? 'snack' : 'main'; }
// Which recipe types fit a meal slot (a snack slot also takes pre-workout and desserts).
function slotTypes(slot){ return slot==='Breakfast'? ['breakfast'] : slot==='Snack'? ['snack','preworkout','dessert'] : ['main']; }
function fitsSlot(r, slot){ const t=mealTypes(r); return slotTypes(slot).some(x=>t.includes(x)); }
function typeLabel(m){ const t=MEAL_TYPES.find(x=>x[0]===m); return t? t[1] : m; }
function typeChips(cur, action){
  return `<div class="tags">${[['','All','']].concat(MEAL_TYPES).map(([k,l,e])=>`<button class="tag ${cur===k?'on':''}" data-a="${action}" data-v="${k}">${e?e+' ':''}${l}</button>`).join('')}</div>`;
}

function weekKeyFor(d, ws){ const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()); const wd=(x.getDay()-ws+7)%7; x.setDate(x.getDate()-wd); return ymd(x); }
function weekKey(d){ return weekKeyFor(d, WS); }
function ymd(x){ return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); }
function parseYmd(k){ const [y,m,d]=k.split('-').map(Number); return new Date(y,m-1,d); }
function addDays(k,n){ const d=parseYmd(k); d.setDate(d.getDate()+n); return ymd(d); }
const MON_PT=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function fmtShort(d){ return LANG==='pt'? `${d.getDate()} ${MON_PT[d.getMonth()]}` : d.toLocaleDateString('en-US',{month:'short',day:'numeric'}); }
function weekLabel(k){ const a=parseYmd(k), b=parseYmd(addDays(k,6)); const same=a.getMonth()===b.getMonth(); return fmtShort(a)+' – '+(same? b.getDate(): fmtShort(b)); }
function relWeek(k){ const cur=weekKey(new Date()); const diff=Math.round((parseYmd(k)-parseYmd(cur))/864e5/7); return diff===0?'This week':diff===1?'Next week':diff===-1?'Last week':(diff>0?`In ${diff} weeks`:`${-diff} weeks ago`); }

let toastT;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),2200); }

/* ============ Ingredient parsing ============ */
const UNITS = {
  tsp:{fam:'vol',f:4.929,l:'tsp'}, tbsp:{fam:'vol',f:14.787,l:'tbsp'}, dsp:{fam:'vol',f:9.86,l:'dessert spoon',pl:'dessert spoons'}, cup:{fam:'vol',f:236.6,l:'cup',pl:'cups'},
  ml:{fam:'vol',f:1,l:'ml'}, l:{fam:'vol',f:1000,l:'l'}, floz:{fam:'vol',f:29.57,l:'fl oz'},
  pint:{fam:'vol',f:473,l:'pint',pl:'pints'}, quart:{fam:'vol',f:946,l:'quart',pl:'quarts'}, gallon:{fam:'vol',f:3785,l:'gallon',pl:'gallons'},
  g:{fam:'wt',f:1,l:'g'}, kg:{fam:'wt',f:1000,l:'kg'}, oz:{fam:'wt',f:28.35,l:'oz'}, lb:{fam:'wt',f:453.6,l:'lb',pl:'lb'},
  clove:{l:'clove',pl:'cloves'}, can:{l:'can',pl:'cans'}, jar:{l:'jar',pl:'jars'}, pinch:{l:'pinch',pl:'pinches'},
  slice:{l:'slice',pl:'slices'}, bunch:{l:'bunch',pl:'bunches'}, head:{l:'head',pl:'heads'}, stick:{l:'stick',pl:'sticks'},
  sprig:{l:'sprig',pl:'sprigs'}, bag:{l:'bag',pl:'bags'}, package:{l:'pack',pl:'packs'}, handful:{l:'handful',pl:'handfuls'},
  piece:{l:'piece',pl:'pieces'}, fillet:{l:'fillet',pl:'fillets'}, stalk:{l:'stalk',pl:'stalks'}, block:{l:'block',pl:'blocks'},
  dash:{l:'dash',pl:'dashes'}
};
const ALIASES = {};
(function(){
  const a = {
    tsp:'teaspoon teaspoons tsp tsps', dsp:'dsp', tbsp:'tablespoon tablespoons tbsp tbsps tbs tbl tblsp', cup:'cup cups',
    ml:'ml milliliter milliliters millilitre millilitres mls', l:'l liter liters litre litres', oz:'oz ounce ounces ozs',
    lb:'lb lbs pound pounds', g:'g gram grams gr grs', kg:'kg kgs kilogram kilograms kilo kilos', pint:'pint pints pt',
    quart:'quart quarts qt qts', gallon:'gallon gallons gal', clove:'clove cloves', can:'can cans tin tins',
    jar:'jar jars', pinch:'pinch pinches', slice:'slice slices', bunch:'bunch bunches', head:'head heads',
    stick:'stick sticks', sprig:'sprig sprigs', bag:'bag bags', package:'package packages pack packs pkg pkgs packet packets',
    handful:'handful handfuls', piece:'piece pieces pc pcs', fillet:'fillet fillets', stalk:'stalk stalks', block:'block blocks', dash:'dash dashes'
  };
  for (const k in a) a[k].split(' ').forEach(w => ALIASES[w]=k);
})();
const FRAC = {'½':.5,'⅓':1/3,'⅔':2/3,'¼':.25,'¾':.75,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875,'⅕':.2};
function toNum(s){
  s=s.trim();
  let m;
  if ((m=s.match(/^(\d+)\s+(\d+)\/(\d+)$/))) return +m[1] + m[2]/m[3];
  if ((m=s.match(/^(\d+)\s*([½⅓⅔¼¾⅛⅜⅝⅞⅕])$/))) return +m[1] + FRAC[m[2]];
  if ((m=s.match(/^(\d+)\/(\d+)$/))) return m[1]/m[2];
  if (FRAC[s]!=null) return FRAC[s];
  return parseFloat(s);
}
const NUM = '(\\d+\\s+\\d+\\/\\d+|\\d+\\s*[½⅓⅔¼¾⅛⅜⅝⅞⅕]|\\d+\\/\\d+|\\d+(?:\\.\\d+)?|[½⅓⅔¼¾⅛⅜⅝⅞⅕])';
const NUM_RE = new RegExp('^'+NUM+'\\s*');
const RANGE_RE = new RegExp('^(?:-|–|to)\\s*'+NUM+'\\s*');
const DROP_WORDS = new Set(['fresh','freshly','chopped','minced','finely','roughly','thinly','sliced','grated','large','medium','small','ripe','boneless','skinless','peeled','packed','heaping','level','about','approximately','extra-virgin',
  'picado','picada','picados','picadas','fatiado','fatiada','fatiados','fatiadas','laminado','laminados','laminada','laminadas','maduro','madura','maduros','maduras','bem','grande','grandes','pequeno','pequena','pequenos','pequenas','médio','média','medio','media','cortado','cortada','cortados','cortadas','esmagado','esmagada','triturado','triturada','aprox.','aproximadamente','cerca']);
const KEEP_PLURAL = new Set(['hummus','couscous','asparagus','molasses','swiss','brussels','grits','oats','greens','chips','noodles','sprouts','glass','bass','molasses','lettuce']);

function singular(w){
  if (KEEP_PLURAL.has(w) || w.length<4) return w;
  if (/ões$/.test(w)) return w.slice(0,-3)+'ão';
  if (/ães$/.test(w)) return w.slice(0,-3)+'ão';
  if (/(ais|eis|óis|uis)$/.test(w)) return w.slice(0,-2)+'l';
  if (/ies$/.test(w)) return w.slice(0,-3)+'y';
  if (/(tomato|potato|mango)es$/.test(w)) return w.slice(0,-2);
  if (/(ch|sh|x|ss)es$/.test(w)) return w.slice(0,-2);
  if (/ves$/.test(w) && w!=='olives' && w!=='chives') return w.slice(0,-3)+'f';
  if (/[^su]s$/.test(w)) return w.slice(0,-1);
  return w;
}
function normName(name){
  let s=name.toLowerCase().replace(/[^a-z0-9à-ÿ\s\-'&]/g,' ').replace(/\s+/g,' ').trim();
  let w=s.split(' ').filter(x=>x && !DROP_WORDS.has(x) && x!=='and' );
  while (w.length && /^(of|de|do|da|dos|das)$/.test(w[0])) w.shift();
  if (!w.length) return '';
  w[w.length-1]=singular(w[w.length-1]);
  return w.join(' ');
}
// Portuguese measures -> the units the parser knows
const PT_MEASURES = [
  [/\bcolher(?:es)?\s+(?:de\s+)?sopa(?:\s+(?:cheias?|rasas?|bem\s+cheias?))?\b/gi,'tbsp'], [/\bc\.\s*sopa\b/gi,'tbsp'],
  [/\bcolher(?:es)?\s+(?:de\s+)?sobremesa\b/gi,'dsp'], [/\bcolher(?:es)?\s+(?:de\s+)?(?:chá|cha|café|cafe)\b/gi,'tsp'], [/\bc\.\s*chá\b/gi,'tsp'],
  [/\b(?:chávenas?|chavenas?|xícaras?|xicaras?)\b/gi,'cup'], [/\bdentes?\s+(?:de\s+)?(?=alho)/gi,'clove '],
  [/\blatas?\b/gi,'can'], [/\bpitadas?\b/gi,'pinch'], [/\bfatias?\b/gi,'slice'], [/\bfrascos?\b/gi,'jar'], [/\b(?:embalagens?|emb\.|pacotes?)\b/gi,'package'],
  [/\b(?:mãos?-cheias?|punhados?)\b/gi,'handful'], [/\bfios?\b(?=\s+de)/gi,'dash'], [/\bunidades?\b|\bun\.\s/gi,''], [/\bcubos?\b(?=\s+de)/gi,'piece'],
];
for (const m of PT_MEASURES) m[0]=U(m[0]);
function parseIng(line){
  let raw=String(line||'').trim();
  let s=raw.replace(/^[-–•*▢☐□•✔✓]+\s*/,'').replace(/^\d+[.)]\s+(?=\D)/,'');
  s=s.replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
  s=s.replace(/\b(to taste|as needed|optional|for serving|for garnish|or more|plus more)\b/gi,'').replace(/(?:^|\s)(a gosto|q\.?\s?b\.?|à escolha|a escolha|para servir|opcional|\(opcional\))(?=\s|$|,)/gi,' ').replace(/\s+/g,' ').trim();
  if (/[ãõçáéíóúâê]|\bde\b|\bcolher|\bchávena|\blata/i.test(s)) for (const [re,u] of PT_MEASURES) s=s.replace(re,u);
  s=s.replace(/^(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l|mg)\b/i,'$1 $2').replace(/(\d),(\d)/g,'$1.$2');
  let amt=null, unit=null, m;
  if ((m=s.match(NUM_RE))){
    amt=toNum(m[1]); s=s.slice(m[0].length);
    const r=s.match(RANGE_RE); if (r){ amt=toNum(r[1]); s=s.slice(r[0].length); }
  } else if (/^(a|an|one)\s/i.test(s)){ amt=1; s=s.replace(/^(a|an|one)\s+/i,''); }
  if (amt!=null){
    const w=s.split(' ');
    const t0=(w[0]||'').toLowerCase().replace(/\.$/,'');
    if (t0==='fl' && /^oz/i.test(w[1]||'')){ unit='floz'; w.splice(0,2); }
    else if (t0==='fluid' && /^ounces?/i.test(w[1]||'')){ unit='floz'; w.splice(0,2); }
    else if (ALIASES[t0] && !(t0==='l' && w.length===1)){ unit=ALIASES[t0]; w.shift(); }
    s=w.join(' ').replace(/^(of|de|do|da|dos|das)\s+/i,'');
  }
  let base=s.split(',')[0].trim();
  base=base.replace(/\s+(or|and\/or|ou)\s+.*$/i,'').replace(/\s+\+\s+.*$/,'').trim();
  if (amt!=null && !unit){
    const w=base.split(' ');
    const last=(w[w.length-1]||'').toLowerCase();
    if (w.length>1 && ALIASES[last] && !UNITS[ALIASES[last]].f){ unit=ALIASES[last]; w.pop(); base=w.join(' '); }
  }
  const key=normName(base);
  let display=base.replace(/\s+/g,' ').trim();
  display=display.split(' ').filter(x=>!DROP_WORDS.has(x.toLowerCase())).join(' ') || display;
  display=display.charAt(0).toUpperCase()+display.slice(1);
  return {raw, amt, unit, key, name: display};
}

/* ============ Quantities & formatting ============ */
function fmtNum(n){
  if (n==null || isNaN(n)) return '';
  if (n>=20) return String(Math.round(n));
  const whole=Math.floor(n+1e-9), frac=n-whole;
  const fr=[[0,''],[.125,'⅛'],[.25,'¼'],[1/3,'⅓'],[.5,'½'],[2/3,'⅔'],[.75,'¾'],[1,'']];
  let best=fr[0], bd=1;
  for (const f of fr){ const d=Math.abs(frac-f[0]); if (d<bd){ bd=d; best=f; } }
  if (bd<0.04){
    if (best[0]===1) return String(whole+1);
    if (best[0]===0) return String(whole);
    return (whole?whole:'')+best[1];
  }
  return String(Math.round(n*10)/10);
}
const UNITS_PT = { tsp:['c. chá'], tbsp:['c. sopa'], dsp:['c. sobremesa'], cup:['chávena','chávenas'], floz:['fl oz'], pint:['pint'], quart:['quart'], gallon:['galão','galões'],
  clove:['dente','dentes'], can:['lata','latas'], jar:['frasco','frascos'], pinch:['pitada','pitadas'], slice:['fatia','fatias'], bunch:['molho','molhos'], head:['cabeça','cabeças'],
  stick:['barra','barras'], sprig:['raminho','raminhos'], bag:['saco','sacos'], package:['embalagem','embalagens'], handful:['mão-cheia','mãos-cheias'], piece:['pedaço','pedaços'],
  fillet:['filete','filetes'], stalk:['talo','talos'], block:['bloco','blocos'], dash:['fio','fios'] };
function unitLabel(u,n){ const U=UNITS[u]; if(!U) return '';
  if (LANG==='pt' && UNITS_PT[u]){ const a=UNITS_PT[u]; return (n>1 && a[1])? a[1] : a[0]; }
  return (n>1 && U.pl)? U.pl : U.l; }
function fmtAmount(amt,unit){
  if (amt==null) return '';
  const n=fmtNum(amt);
  return unit? `${n} ${unitLabel(unit,amt)}` : n;
}
function bestUnit(fam, base, pref){
  // returns [value, unit]
  let u=pref, v=base/UNITS[u].f;
  if (fam==='vol'){
    if ((u==='tsp') && v>=3){ u='tbsp'; v=base/UNITS.tbsp.f; }
    if ((u==='tbsp') && v>=8){ u='cup'; v=base/UNITS.cup.f; }
    if (u==='ml' && v>=1000){ u='l'; v=base/1000; }
  } else if (fam==='wt'){
    if (u==='g' && v>=1000){ u='kg'; v=base/1000; }
    if (u==='oz' && v>=16){ u='lb'; v=base/UNITS.lb.f; }
  }
  if ((u==='g'||u==='ml') && v>=10) v=Math.round(v/5)*5;
  return [v,u];
}

/* ============ Aisles & emoji ============ */
const AISLES = [
  ['Produce','🥬'],['Meat & Seafood','🥩'],['Dairy & Eggs','🧀'],['Bakery','🍞'],['Pantry','🥫'],['Spices & Seasonings','🧂'],['Frozen','🧊'],['Other','🛒']
];
const AISLE_RULES = [
  ['Frozen',/\bfrozen\b|congelad/],
  ['Spices & Seasonings',/\b(salt|black pepper|white pepper|peppercorn|paprika|cumin|oregano|chili powder|curry powder|cinnamon|turmeric|garam masala|seasoning|garlic powder|onion powder|pepper flake|chili flake|red pepper flake|nutmeg|bay leaf|coriander|cayenne|thyme dried|dried|allspice|clove ground|smoked paprika|italian seasoning|za'atar|sumac|cardamom|five spice|powder|sal|pimenta|paprika|páprica|orégãos|oregãos|oregaos|caril|canela|cominhos|noz-moscada|louro|tomilho seco|alho em pó|cebola em pó|especiaria|tempero)\b/],
  ['Pantry',/\b(broth|stock|bouillon|sauce|paste|oil|vinegar|flour|sugar|rice|pasta|spaghetti|penne|noodle|quinoa|couscous|oat|lentil|bean|chickpea|coconut milk|honey|syrup|peanut butter|almond butter|nut|seed|cornstarch|baking|yeast|cocoa|chocolate|raisin|cracker|chip|cereal|mustard|ketchup|mayo|mayonnaise|sriracha|tahini|canned|jam|breadcrumb|panko|stuffing|tortilla chip|olive|azeite|óleo|oleo|vinagre|farinha|açúcar|acucar|arroz|massa|esparguete|aveia|lentilha|feijão|feijao|grão|grao|leite de coco|mel|xarope|manteiga de amendoim|frutos secos|amêndoa|amendoa|amendoim|noz|sementes|chia|fermento|cacau|chocolate|proteína em pó|proteina em pó|whey|café|cafe|matcha|polpa de tomate|molho de soja|mostarda|ketchup|maionese|enlatad|atum enlatado|tapioca|quinoa|corn flakes|cereais|tâmara|tamara|adoçante|adocante|stevia|baunilha|bolacha|wrap|tortilha de trigo|tortitas?|côco ralado|coco ralado|farinha de côco|pão ralado|tâmaras?|frutos? secos?|wraps?|azeitonas?|avelãs?|cajus?|granola|pistachos?|tabasco|preparado)\b/],
  ['Meat & Seafood',/\b(chicken|beef|steak|pork|turkey|bacon|sausage|ham|lamb|salmon|shrimp|prawn|tuna|cod|tilapia|fish|mince|ground meat|chorizo|prosciutto|meatball|duck|crab|scallop|veal|pepperoni|salami|frango|peru|vaca|novilho|porco|carne|bife|bifes|salmão|salmao|pescada|bacalhau|camarão|camarao|lombo|fiambre|presunto|chouriço|tofu|atum|filetes?|hambúrguer)\b/],
  ['Dairy & Eggs',/\b(milk|cheese|butter|yogurt|yoghurt|cream|egg|parmesan|mozzarella|feta|cheddar|ricotta|halloumi|kefir|ghee|sour cream|cottage|leite|queijo|manteiga|iogurte|natas|ovo|ovos|claras?|gema|mozarela|requeijão|requeijao|kefir)\b/],
  ['Bakery',/\b(bread|tortilla|bun|pita|bagel|wrap|naan|roll|baguette|croissant|english muffin|brioche|sourdough|flatbread|pão|pao|tostas?|bagels?)\b/],
  ['Produce',/\b(tomato|onion|garlic|bell pepper|jalapeno|jalapeño|chili|chilli|pepper|lemon|lime|orange|apple|banana|berry|berries|blueberr|strawberr|raspberr|grape|potato|sweet potato|carrot|broccoli|cauliflower|spinach|kale|lettuce|arugula|cabbage|cucumber|zucchini|courgette|eggplant|aubergine|avocado|mushroom|corn|celery|ginger|herb|cilantro|parsley|basil|mint|dill|thyme|rosemary|scallion|green onion|shallot|leek|pea|green bean|asparagus|squash|pumpkin|mango|pineapple|peach|pear|melon|watermelon|radish|beet|fennel|bok choy|sprout|greens|salad|tomate|cebola|alho|pimento|malagueta|limão|limao|laranja|maçã|maca|banana|frutos vermelhos|morango|mirtilo|framboesa|uva|batata|batata doce|batata-doce|cenoura|brócolos|brocolos|couve|espinafre|alface|rúcula|rucula|pepino|curgete|courgette|beringela|abacate|cogumelo|milho|aipo|gengibre|coentros|salsa|manjericão|manjericao|hortelã|cebolinho|alho-francês|ervilha|feijão verde|abóbora|abobora|manga|ananás|pêssego|pêra|pera|melão|beterraba|frutas?|legumes?|frutos? vermelhos?|tomates?|cenouras?|courgetes?|agrião|espinafres?)\b/],
];
const EMO = [
  [/tomate/,'🍅'],[/cebola|alho-franc/,'🧅'],[/^alho|\balho\b/,'🧄'],[/pimento/,'🫑'],[/malagueta/,'🌶️'],[/limão|limao|lima\b/,'🍋'],[/batata/,'🥔'],[/cenoura/,'🥕'],[/brócolos|brocolos|couve-flor/,'🥦'],
  [/espinafre|alface|rúcula|rucula|couve/,'🥬'],[/pepino|courgette|curgete/,'🥒'],[/abacate/,'🥑'],[/cogumelo/,'🍄'],[/milho/,'🌽'],[/gengibre/,'🫚'],[/maçã|maca\b/,'🍎'],
  [/frutos vermelhos|mirtilo|morango|framboesa/,'🫐'],[/coentros|salsa\b|manjeric|hortelã/,'🌿'],[/frango|peru\b/,'🍗'],[/vaca|novilho|bife|carne/,'🥩'],[/fiambre|presunto|bacon/,'🥓'],
  [/camarão|camarao/,'🍤'],[/salmão|salmao|pescada|atum|peixe|bacalhau/,'🐟'],[/ovo|clara|gema/,'🥚'],[/leite/,'🥛'],[/iogurte/,'🥣'],[/queijo|mozarela|requeijão/,'🧀'],[/manteiga(?! de amendoim)/,'🧈'],
  [/pão|pao|tosta/,'🍞'],[/wrap|tortilha/,'🫓'],[/arroz/,'🍚'],[/massa|esparguete/,'🍝'],[/aveia/,'🥣'],[/feijão|grão|lentilha/,'🫘'],[/mel\b|xarope/,'🍯'],[/azeite|óleo/,'🫒'],[/^sal\b|\bsal\b/,'🧂'],
  [/coco|côco/,'🥥'],[/amendoim|amêndoa|noz|sementes|frutos secos/,'🥜'],[/cacau|chocolate/,'🍫'],[/café|cafe\b/,'☕'],[/proteína|proteina|whey/,'💪'],[/tâmara|tamara/,'🌴'],
  [/tomato/,'🍅'],[/onion|shallot|scallion|leek/,'🧅'],[/garlic/,'🧄'],[/bell pepper|^pepper$/,'🫑'],[/jalape|chili|chilli/,'🌶️'],[/lemon|lime/,'🍋'],
  [/sweet potato|potato/,'🥔'],[/carrot/,'🥕'],[/broccoli|cauliflower/,'🥦'],[/spinach|kale|lettuce|cabbage|greens|arugula|bok choy/,'🥬'],
  [/cucumber|zucchini/,'🥒'],[/avocado/,'🥑'],[/mushroom/,'🍄'],[/corn/,'🌽'],[/ginger/,'🫚'],[/apple/,'🍎'],[/banana/,'🍌'],[/berr/,'🫐'],[/orange/,'🍊'],
  [/mango|pineapple/,'🥭'],[/cilantro|parsley|basil|mint|dill|herb|rosemary|thyme/,'🌿'],[/chicken|turkey/,'🍗'],[/beef|steak|lamb|mince/,'🥩'],
  [/bacon|pork|ham|sausage|chorizo/,'🥓'],[/shrimp|prawn/,'🍤'],[/salmon|fish|cod|tuna|tilapia/,'🐟'],[/egg/,'🥚'],[/milk|cream|kefir/,'🥛'],
  [/yogurt|yoghurt/,'🥣'],[/cheese|parmesan|mozzarella|feta|cheddar|ricotta|halloumi/,'🧀'],[/butter|ghee/,'🧈'],[/bread|baguette|bun|roll|bagel/,'🍞'],
  [/tortilla|wrap|pita|naan|flatbread/,'🫓'],[/rice/,'🍚'],[/pasta|spaghetti|penne|noodle/,'🍝'],[/oat|cereal/,'🥣'],[/bean|chickpea|lentil|pea/,'🫘'],
  [/honey|syrup/,'🍯'],[/oil/,'🫒'],[/salt/,'🧂'],[/coconut/,'🥥'],[/nut|seed/,'🥜'],[/broth|stock/,'🍲'],[/sauce|paste|vinegar/,'🥫']
];
for (const r of AISLE_RULES) r[1]=U(r[1]);
for (const r of EMO) r[0]=U(r[0]);
function aisleOf(key, units){
  if (units && (units.has('can')||units.has('jar'))) return 'Pantry';
  if (key==='pepper' || key==='black pepper') return 'Spices & Seasonings';
  for (const [a,re] of AISLE_RULES) if (re.test(key)) return a;
  return 'Other';
}
function emojiOf(key, aisle){
  for (const [re,e] of EMO) if (re.test(key)) return e;
  const a=AISLES.find(x=>x[0]===aisle); return a? a[1]:'🛒';
}
const R_EMO=[[/curry/,'🍛'],[/chili|chilli/,'🌶️'],[/soup|stew/,'🍲'],[/salad/,'🥗'],[/taco|burrito|fajita/,'🌮'],[/pasta|spaghetti|lasagna|penne|mac/,'🍝'],
  [/pizza/,'🍕'],[/burger/,'🍔'],[/oat|porridge|granola/,'🥣'],[/egg|omelet|frittata|shakshuka/,'🍳'],[/pancake|waffle/,'🥞'],[/shrimp|prawn/,'🍤'],
  [/salmon|fish|cod|tuna/,'🐟'],[/stir.?fry|noodle|ramen|lo mein/,'🍜'],[/rice|bowl/,'🍚'],[/chicken|turkey/,'🍗'],[/beef|steak/,'🥩'],[/pork/,'🥓'],
  [/sandwich|wrap/,'🥪'],[/smoothie/,'🥤'],[/cake|cookie|muffin|brownie/,'🧁'],[/sushi/,'🍣']];
for (const r of R_EMO) r[0]=U(r[0]);
function recipeEmoji(r){ if (r.emoji) return r.emoji; const t=(r.title||'').toLowerCase(); for (const [re,e] of R_EMO) if (re.test(t)) return e; return '🍽️'; }
const TINTS=['#E3EFCB','#F6E1C6','#F3D6CF','#DCE8E6','#EDE3F2','#F4ECC4','#D9E6D2'];
function photoOf(r){ return (r && r.photo) || ''; }
function artStyle(photo, id){ return photo? `background:${tint(id)} url('${esc(photo)}') center/cover` : `background:${tint(id)}`; }
function tint(id){ let h=0; for (const c of String(id)) h=(h*31+c.charCodeAt(0))>>>0; return TINTS[h%TINTS.length]; }

/* ============ State ============ */
const DEFAULT_SETTINGS = { servings:2, staples:'salt, black pepper, pepper, water', autoDays:[1,2,3,4,5], autoSlot:'Dinner', weekStart:0, autoCover:1, autoKeep:true };
let S = { recipes:{}, plan:{weeks:{}}, grocery:{checked:{}, extras:{}}, settings:clone(DEFAULT_SETTINGS) };
let UI = { tab:'plan', week: weekKey(new Date()), q:'', tag:'', hideChecked:false, sheet:null, rtab:'mine', bookBy:'', mtype:'' };

function getWeek(wk, create){
  let w=S.plan.weeks[wk];
  if (!w && create){ w=S.plan.weeks[wk]={days:[[],[],[],[],[],[],[]]}; }
  if (w && (!Array.isArray(w.days) || w.days.length!==7)) w.days=[[],[],[],[],[],[],[]];
  return w || {days:[[],[],[],[],[],[],[]]};
}
const SLOT_SHORT={Breakfast:'Bkfst',Lunch:'Lunch',Dinner:'Dinner',Snack:'Snack'};
// A days × meals grid of toggles; sel(dayIndex, slot) says which cells are on.
// occ (optional): Map "day|slot" -> [recipe titles already planned there]
function mealGrid(action, sel, occ){
  return `<div class="mgrid"><div></div>${SLOTS.map(s=>`<div class="mh">${tr(SLOT_SHORT[s])}</div>`).join('')}`+
    DAYS.map((d,i)=>`<div class="md">${d}</div>`+SLOTS.map(s=>{ const on=sel(i,s), o=occ && occ.get(i+'|'+s);
      const label=o? `${d} ${tr(SLOT_SHORT[s])}: ${o.join(', ')}` : '';
      return `<button type="button" data-a="${action}" data-i="${i}" data-s="${s}" class="mc ${on?'on':''} ${o?'occ':''}" ${o? `title="${esc(label)}" aria-label="${esc(label)}"`:''}>${on?'✓':''}</button>`; }).join('')).join('')+`</div>`;
}
// What's already on the plan for a week, by "day|slot" (cooking sessions left out)
function occupiedMeals(wk){
  const m=new Map(), w=S.plan.weeks[wk]; if (!w) return m;
  (w.days||[]).forEach((l,d)=>l.forEach(e=>{ if (e.batch) return; const r=S.recipes[e.rid]; const k=d+'|'+e.slot;
    (m.get(k)||m.set(k,[]).get(k)).push(r? V(r).title : tr('Deleted recipe')); }));
  return m;
}
function occupiedLegend(occ, cells){
  if (!occ.size) return '';
  const rows=[...occ.entries()].sort((a,b)=>{ const [ad,as]=a[0].split('|'), [bd,bs]=b[0].split('|'); return ad-bd || slotIdx(as)-slotIdx(bs); });
  return `<div class="occ-legend"><span class="occ-dot"></span> ${tr('Already planned this week')}:
    <span data-notr>${rows.map(([k,t])=>{ const [d,sl]=k.split('|'); const both=cells && cells.includes(k); return `<b${both?' style="color:var(--warn)"':''}>${DAYS[+d]} ${esc(tr(SLOT_SHORT[sl]))}</b> ${esc(t.join(', '))}`; }).join(' · ')}</span></div>`;
}
function toggleCell(arr, i, s){ const k=i+'|'+s; const j=arr.indexOf(k); if (j<0) arr.push(k); else arr.splice(j,1); }
function sortCells(arr){ return arr.map(k=>{ const [i,s]=k.split('|'); return {di:+i, s}; }).sort((a,b)=>a.di-b.di || slotIdx(a.s)-slotIdx(b.s)); }
function slotIdx(s){ if (s==='Prep') return -1; const i=SLOTS.indexOf(s); return i<0?9:i; }

/* ============ Backend (Supabase) ============ */
const CFG = window.PREP_CONFIG || {};
const AI_ON = CFG.ai !== false;
let sb = null;            // Supabase client
let ME = { id:null, email:'', name:'', isAdmin:false, country:'', city:'', avatar:'' };
const PROFILES = {};
let POP = {};   // recipe id -> how many people have planned it
let POP_OK = false;
async function fetchProfiles(ids, names){
  let p=await sb.from('profiles').select('id,name,country,city,avatar').in('id', ids);
  if (p.error) p=await sb.from('profiles').select('id,name').in('id', ids);
  (p.data||[]).forEach(x=>{ names[x.id]=x.name||''; PROFILES[x.id]=x; });
}
let mode = 'cloud';
let cloudNote = '';
let BOOK = { rows:[], ready:false, err:'', loading:false };
let REVIEW = { recipes:[], photos:[], access:[], more:[], loaded:false };
const PHOTOS = {};
// Recipes: everyone sees the admin's recipes and any approved ones; yours can be private, pending or rejected.
function recipeData(r){ const { photoPreview, owner, status, shared, _dl, reviewNote, ...data } = r; return data; }
function isMine(r){ return !!r && (!r.owner || r.owner===ME.id); }
function canWrite(r){ return !!r && (isMine(r) || ME.isAdmin); }
function isVisible(r){ return !!r && (isMine(r) || r.status==='public'); }
function allRecipes(){
  return Object.values(S.recipes).filter(r=>isVisible(r) && !(isMine(r) && r.from && S.recipes[r.from.rid] && !isMine(S.recipes[r.from.rid])));
}
function PROFILE_COLS(){ return POP_OK; }  // the profile/popularity update has been installed
// Record (once per recipe) that you've planned it, so popular recipes can be counted.
let USED=null;
function syncUses(){
  if (!ME.id || !POP_OK) return;
  if (!USED){ try{ USED=new Set(JSON.parse(localStorage.getItem('prep.used.'+ME.id)||'[]')); }catch(e){ USED=new Set(); } }
  const ids=new Set(); Object.values(S.plan.weeks||{}).forEach(w=>(w.days||[]).forEach(l=>l.forEach(e=>{ if (e.rid) ids.add(e.rid); })));
  const fresh=[...ids].filter(id=>!USED.has(id) && S.recipes[id] && (S.recipes[id].status==='public' || isMine(S.recipes[id])));
  if (!fresh.length) return;
  api.markUsed(fresh).then(()=>{ fresh.forEach(id=>{ USED.add(id); if (S.recipes[id] && S.recipes[id].status==='public') POP[id]=(POP[id]||0)+1; });
    try{ localStorage.setItem('prep.used.'+ME.id, JSON.stringify([...USED])); }catch(e){} }).catch(()=>{});
}
function popCount(r){ return (r && POP[r.id]) || 0; }
function popRank(){ return Object.entries(POP).filter(([id,n])=>n>=2 && S.recipes[id] && S.recipes[id].status==='public').sort((a,b)=>b[1]-a[1]).slice(0,15).map(x=>x[0]); }
function isPopular(r){ return popRank().includes(r.id); }
function avatarHTML(uid, size=28){
  const p=PROFILES[uid]||{}; const nm=(uid===ME.id? ME.name : (p.name||NAMES[uid]||'?'))||'?'; const av=uid===ME.id? ME.avatar : p.avatar;
  const st=`width:${size}px;height:${size}px;border-radius:50%;flex:none;display:inline-grid;place-items:center;font-weight:800;font-size:${Math.round(size*.45)}px;vertical-align:middle;`;
  return av? `<span style="${st}background:#ddd url('${esc(av)}') center/cover"></span>` : `<span style="${st}background:${tint(uid||'x')};color:var(--green)">${esc(nm.trim().charAt(0).toUpperCase())}</span>`;
}
function placeOf(uid){ const p=uid===ME.id? ME : (PROFILES[uid]||{}); return [p.city, p.country].filter(Boolean).join(', '); }
function isFav(r){ return !!r && (isMine(r)? !!r.fav : (S.settings.favs||[]).includes(r.id)); }
function toggleFav(r){
  if (isMine(r)){ r.fav=!r.fav; persist(r.id); }
  else { const f=Array.isArray(S.settings.favs)? S.settings.favs : (S.settings.favs=[]); const k=f.indexOf(r.id); if (k<0) f.push(r.id); else f.splice(k,1); persist('settings'); }
  return isFav(r);
}
function notifyAdmin(kind, title){ if (ME.isAdmin || !AI_ON) return; api.ai('notify', { kind, title, name:ME.name||'' }).catch(()=>{}); }
let NAMES = {};

// The data layer. Everything that talks to the server goes through here,
// so it can be swapped (tests use a fake one via window.PREP_API).
const api = window.PREP_API || {
  async init(){
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    sb = createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth:{ persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } });
  },
  async session(){ const { data } = await sb.auth.getSession(); return data.session; },
  onAuth(cb){ sb.auth.onAuthStateChange((e, s)=>cb(s, e)); },
  async sendCode(email){
    // invite-only: codes are only sent to people who already have an account
    const { error } = await sb.auth.signInWithOtp({ email, options:{ shouldCreateUser:false, emailRedirectTo: location.origin + location.pathname } });
    if (error) throw error;
  },
  async signInPassword(email, password){ const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error; },
  async signInGoogle(){ const { error } = await sb.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: location.origin + location.pathname } }); if (error) throw error; },
  async resetPassword(email){ const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname }); if (error) throw error; },
  async setPassword(password){ const { error } = await sb.auth.updateUser({ password }); if (error) throw error; },
  async requestAccess(d){
    const { data, error } = await sb.functions.invoke('ai', { body:{ task:'request_access', ...d }, headers:{ 'x-prep-public':'1' } });
    if (error) throw error; if (data && data.error) throw new Error(data.error); return data;
  },
  async myInvites(){
    const [a,b]=await Promise.all([sb.rpc('my_invites'), sb.rpc('my_invite_quota')]);
    if (a.error) throw a.error; const q=(b.data||[])[0]||{used:0, invite_limit:2};
    const mine=await sb.from('invite_requests').select('id,extra,status,created_at').eq('user_id', ME.id).order('created_at',{ascending:false}).limit(5);
    return { invites:a.data||[], used:+q.used||0, limit:+q.invite_limit||2, requests:mine.data||[] };
  },
  async askMore(extra, reason){ const { error } = await sb.from('invite_requests').insert({ extra, reason:reason||null }); if (error) throw error; },
  async adminUsers(){ const { data, error } = await sb.rpc('admin_users'); if (error) throw error; return data||[]; },
  async grantInvites(uid, extra, req){ const { error } = await sb.rpc('admin_grant_invites', { uid, extra, req:req||null }); if (error) throw error; },
  async decideAccess(id, status){ const { error } = await sb.from('access_requests').update({ status }).eq('id', id); if (error) throw error; },
  async denyMore(id){ const { error } = await sb.from('invite_requests').update({ status:'denied' }).eq('id', id); if (error) throw error; },
  async savePhone(phone){ const { error } = await sb.from('profile_private').upsert({ user_id:ME.id, phone:phone||null, updated_at:new Date().toISOString() }); if (error) throw error; },
  async sendFeedback(f){ const { error } = await sb.from('feedback').insert({ kind:f.kind, message:f.message, screenshot:f.screenshot||null, context:f.context||{} }); if (error) throw error; },
  async myFeedback(){ const { data, error } = await sb.from('feedback').select('id,kind,message,screenshot,status,reply,created_at,updated_at').eq('user_id', ME.id).order('created_at',{ascending:false}).limit(30); if (error) throw error; return data||[]; },
  async adminFeedback(){ const { data, error } = await sb.from('feedback').select('*').order('created_at',{ascending:false}).limit(300); if (error) throw error;
    const ids=[...new Set((data||[]).map(x=>x.user_id))]; const names={}; if (ids.length) await fetchProfiles(ids, names); return { rows:data||[], names }; },
  async updateFeedback(id, patch){ const { error } = await sb.from('feedback').update(patch).eq('id', id); if (error) throw error; },
  async ratingStats(){ const { data, error } = await sb.rpc('recipe_rating_stats'); if (error) throw error; return data||[]; },
  async listRatings(rid){ const { data, error } = await sb.from('recipe_ratings').select('recipe_id,user_id,stars,comment,updated_at').eq('recipe_id', rid).order('updated_at',{ascending:false}).limit(100); if (error) throw error;
    const ids=[...new Set((data||[]).map(x=>x.user_id))]; const names={}; if (ids.length) await fetchProfiles(ids, names); return { rows:data||[], names }; },
  async rate(rid, stars, comment){ const { error } = await sb.from('recipe_ratings').upsert({ recipe_id:rid, user_id:ME.id, stars, comment:comment||null }, { onConflict:'recipe_id,user_id' }); if (error) throw error; },
  async unrate(rid, uid){ const { error } = await sb.from('recipe_ratings').delete().eq('recipe_id', rid).eq('user_id', uid||ME.id); if (error) throw error; },
  async myPhone(){ const { data } = await sb.from('profile_private').select('phone').eq('user_id', ME.id).maybeSingle(); return data && data.phone || ''; },
  async verifyCode(email, token){
    const { error } = await sb.auth.verifyOtp({ email, token, type:'email' });
    if (error) throw error;
  },
  async signOut(){ await sb.auth.signOut(); },
  async loadMine(uid){
    const [rec, st, prof, adm] = await Promise.all([
      sb.from('recipes').select('id,user_id,data,status,review_note').or(`user_id.eq.${uid},status.eq.public`).limit(2000),
      sb.from('user_state').select('plan,grocery,settings').eq('user_id', uid).maybeSingle(),
      sb.from('profiles').select('*').eq('id', uid).maybeSingle(),
      sb.from('admins').select('user_id').eq('user_id', uid).maybeSingle(),
    ]);
    if (rec.error) throw rec.error;
    const ids=[...new Set((rec.data||[]).map(r=>r.user_id))]; const names={};
    if (ids.length){ await fetchProfiles(ids, names); }
    const pop = await sb.rpc('recipe_popularity');
    return { recipes: rec.data||[], state: st.data||null, name: prof.data && prof.data.name || '', profile: prof.data||{}, isAdmin: !!adm.data, names, pop: pop.error? null : (pop.data||[]) };
  },
  async saveRecipe(r, uid){
    const data = recipeData(r);
    if (r.owner && r.owner!==uid){ // the admin fixing someone else's recipe
      const { data:row, error } = await sb.from('recipes').update({ data }).eq('id', r.id).select('status').maybeSingle();
      if (error) throw error; return row && row.status;
    }
    const { data:row, error } = await sb.from('recipes').upsert({ id:r.id, user_id:uid, data, status:r.status||'private' }).select('status').maybeSingle();
    if (error) throw error; return row && row.status;
  },
  async loadReview(){
    const [rec, ph] = await Promise.all([
      sb.from('recipes').select('id,user_id,data,updated_at').eq('status','pending').order('updated_at',{ascending:true}),
      sb.from('recipe_photos').select('id,recipe_id,user_id,url,created_at').eq('status','pending').order('created_at',{ascending:true}),
    ]);
    if (rec.error) throw rec.error; if (ph.error) throw ph.error;
    const [acc, more] = await Promise.all([
      sb.from('access_requests').select('id,name,email,message,created_at').eq('status','pending').order('created_at',{ascending:true}),
      sb.from('invite_requests').select('id,user_id,extra,reason,created_at').eq('status','pending').order('created_at',{ascending:true}),
    ]);
    const ids=[...new Set([...(rec.data||[]),...(ph.data||[]),...(more.data||[])].map(x=>x.user_id))]; const names={};
    if (ids.length){ await fetchProfiles(ids, names); }
    const fb = await sb.from('feedback').select('id').eq('status','new');
    return { recipes:rec.data||[], photos:ph.data||[], access:acc.error? [] : (acc.data||[]), more:more.error? [] : (more.data||[]), fbNew:fb.error? 0 : (fb.data||[]).length, names };
  },
  async setStatus(id, st, note){ const { error } = await sb.rpc('admin_set_status', { rid:id, st, note:note||null }); if (error) throw error; },
  async rejectPhoto(id, note){ const { error } = await sb.from('recipe_photos').update({ status:'rejected', review_note:note||null }).eq('id', id); if (error) throw error; },
  async listPhotos(rid){
    const { data, error } = await sb.from('recipe_photos').select('id,recipe_id,user_id,url,status,review_note,created_at').eq('recipe_id', rid).order('created_at',{ascending:false});
    if (error) throw error;
    const ids=[...new Set((data||[]).map(x=>x.user_id))]; const names={};
    if (ids.length){ await fetchProfiles(ids, names); }
    return { photos:data||[], names };
  },
  async addPhoto(rid, url){ const { error } = await sb.from('recipe_photos').insert({ recipe_id:rid, url }); if (error) throw error; },
  async setPhotoStatus(id, st){ const { error } = await sb.from('recipe_photos').update({ status:st }).eq('id', id); if (error) throw error; },
  async removePhoto(id){ const { error } = await sb.from('recipe_photos').delete().eq('id', id); if (error) throw error; },
  async deleteRecipe(id){ const { error } = await sb.from('recipes').delete().eq('id', id); if (error) throw error; },
  async saveState(uid, st){
    const { error } = await sb.from('user_state').upsert({ user_id:uid, plan:st.plan, grocery:st.grocery, settings:st.settings, updated_at:new Date().toISOString() });
    if (error) throw error;
  },
  async saveName(uid, name){ const { error } = await sb.from('profiles').upsert({ id:uid, name }); if (error) throw error; },
  async saveProfile(uid, p){ const { error } = await sb.from('profiles').upsert({ id:uid, name:p.name, country:p.country||null, city:p.city||null, avatar:p.avatar||null }); if (error) throw error; },
  async markUsed(ids){ if (!ids.length) return; const { error } = await sb.from('recipe_uses').upsert(ids.map(id=>({ recipe_id:id, user_id:ME.id })), { onConflict:'recipe_id,user_id', ignoreDuplicates:true }); if (error) throw error; },
  async loadBook(){
    const { data, error } = await sb.from('recipes').select('id,user_id,data,updated_at').eq('shared', true).order('updated_at', { ascending:false }).limit(500);
    if (error) throw error;
    const ids=[...new Set((data||[]).map(r=>r.user_id))];
    let names={};
    if (ids.length){ await fetchProfiles(ids, names); }
    return { rows:data||[], names };
  },
  async adminUnshare(id){ const { error } = await sb.rpc('admin_unshare', { rid:id }); if (error) throw error; },
  async uploadPhoto(uid, blob){
    const path = `${uid}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.jpg`;
    const { error } = await sb.storage.from('photos').upload(path, blob, { contentType:'image/jpeg', upsert:false });
    if (error) throw error;
    return sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
  },
  async deletePhoto(url){
    const m = String(url||'').match(/\/storage\/v1\/object\/public\/photos\/(.+)$/);
    if (m) await sb.storage.from('photos').remove([decodeURIComponent(m[1])]);
  },
  async ai(task, payload){
    const { data, error } = await sb.functions.invoke('ai', { body:{ task, ...payload } });
    if (error){
      let msg='';
      try{ const j = await error.context.json(); msg = j && j.error || ''; }catch(e){}
      const err = new Error(msg || error.message || 'AI request failed'); err.status = error.context && error.context.status; throw err;
    }
    if (data && data.error) throw new Error(data.error);
    return data;
  },
};

/* ---- Week start (meal prep day) ---- */
function remapWeeks(from, to){
  const nw={};
  for (const [k,w] of Object.entries(S.plan.weeks||{})){
    (w.days||[]).forEach((list,i)=>{ if (!list || !list.length) return;
      const dk=addDays(k,i), nk=weekKeyFor(parseYmd(dk),to), ni=Math.round((parseYmd(dk)-parseYmd(nk))/864e5);
      const W=nw[nk]||(nw[nk]={days:[[],[],[],[],[],[],[]]}); W.days[ni].push(...list); });
  }
  S.plan.weeks=nw;
  const nc={}, ne={};
  for (const [k,v] of Object.entries(S.grocery.checked||{})){ const nk=weekKeyFor(parseYmd(k),to); nc[nk]=Object.assign(nc[nk]||{}, v); }
  for (const [k,v] of Object.entries(S.grocery.extras||{})){ const nk=weekKeyFor(parseYmd(k),to); ne[nk]=(ne[nk]||[]).concat(v); }
  S.grocery={checked:nc, extras:ne};
  S.settings.autoDays=[...new Set((S.settings.autoDays||[]).map(i=>(from+i-to+14)%7))];
}
function ensureStart(){
  const want = Number.isInteger(S.settings.weekStart)? S.settings.weekStart : 0;
  const hasWeeks = Object.keys(S.plan.weeks||{}).length>0;
  const have = Number.isInteger(S.plan.start)? S.plan.start : (hasWeeks? 1 : want);
  WS = want; DAYS = DOW.slice(WS).concat(DOW.slice(0,WS));
  UI.week = UI.week? weekKey(parseYmd(UI.week)) : weekKey(new Date());
  if (have!==want){ remapWeeks(have, want); S.plan.start=want; return true; }
  S.plan.start=want; return false;
}
function prune(){
  const cut=addDays(weekKey(new Date()),-56);
  for (const k of Object.keys(S.plan.weeks)) if (k<cut) delete S.plan.weeks[k];
  for (const k of Object.keys(S.grocery.checked)) if (k<cut) delete S.grocery.checked[k];
  for (const k of Object.keys(S.grocery.extras)) if (k<cut) delete S.grocery.extras[k];
}

/* ---- Local cache, so the app opens instantly and survives a bad connection ---- */
const cacheKey = () => 'prep.cache.' + ME.id;
function saveCache(){ try{ localStorage.setItem(cacheKey(), JSON.stringify({recipes:S.recipes, plan:S.plan, grocery:S.grocery, settings:S.settings})); }catch(e){} }
function loadCache(){
  try{ const j=JSON.parse(localStorage.getItem(cacheKey())||'null'); if (!j) return false;
    S.recipes=j.recipes||{}; S.plan=j.plan||{weeks:{}}; S.grocery=j.grocery||{checked:{},extras:{}}; S.settings=Object.assign(clone(DEFAULT_SETTINGS), j.settings||{}); return true;
  }catch(e){ return false; }
}

/* ---- Saving: debounced, retried, one write at a time per item ---- */
const dirty = new Set(); const deleted = new Set(); let saveT=null, saving=false;
function persist(id){
  if (id==='plan'){ prune(); setTimeout(syncUses, 800); }
  if (id==='plan' || id==='grocery' || id==='settings') dirty.add('state');
  else if (S.recipes[id]) { if (canWrite(S.recipes[id])){ dirty.add(id); deleted.delete(id); } }
  else { dirty.delete(id); deleted.add(id); }
  saveCache();
  clearTimeout(saveT); saveT=setTimeout(flushAll, 500);
}
async function flushAll(){
  if (saving){ clearTimeout(saveT); saveT=setTimeout(flushAll, 400); return; }
  if (!ME.id) return;
  saving=true; let failed=false;
  try{
    for (const id of [...deleted]){ try{ await api.deleteRecipe(id); deleted.delete(id); }catch(e){ failed=true; } }
    for (const id of [...dirty]){
      dirty.delete(id);
      try{
        if (id==='state') await api.saveState(ME.id, {plan:S.plan, grocery:S.grocery, settings:S.settings});
        else if (S.recipes[id]){ const st=await api.saveRecipe(S.recipes[id], ME.id); if (st && S.recipes[id] && S.recipes[id].status!==st){ S.recipes[id].status=st; saveCache(); if (!UI.sheet) render(); } }
      }catch(e){ dirty.add(id); failed=true; }
    }
  } finally { saving=false; }
  setSync(failed? 'offline' : 'ok');
  if (failed){ clearTimeout(saveT); saveT=setTimeout(flushAll, 15000); }
}
window.addEventListener('online', ()=>{ if (dirty.size||deleted.size) flushAll(); });
let SYNC='ok';
function setSync(s){ if (SYNC!==s){ SYNC=s; if (!UI.sheet) render(); } }

async function loadFromServer(){
  try{
    const d = await api.loadMine(ME.id);
    ME.name=d.name; ME.isAdmin=d.isAdmin; Object.assign(NAMES, d.names||{});
    const pf=d.profile||{}; ME.country=pf.country||''; ME.city=pf.city||''; ME.avatar=pf.avatar||''; PROFILES[ME.id]={id:ME.id, name:ME.name, country:ME.country, city:ME.city, avatar:ME.avatar};
    if (d.pop){ POP={}; d.pop.forEach(x=>POP[x.recipe_id]=+x.users||0); POP_OK=true; }
    const rec={}; d.recipes.forEach(row=>{ const {shared, ...data}=row.data||{}; rec[row.id]={...data, id:row.id, owner:row.user_id||ME.id, status:row.status||(row.shared?'public':'private'), reviewNote:row.review_note||''}; });
    // keep local edits that haven't reached the server yet
    for (const id of dirty) if (S.recipes[id]) rec[id]=S.recipes[id];
    for (const id of deleted) delete rec[id];
    S.recipes=rec;
    if (d.state && !dirty.has('state')){
      if (d.state.plan) S.plan=d.state.plan;
      if (d.state.grocery) S.grocery={checked:d.state.grocery.checked||{}, extras:d.state.grocery.extras||{}};
      if (d.state.settings) S.settings=Object.assign(clone(DEFAULT_SETTINGS), d.state.settings);
      if (S.settings.lang && S.settings.lang!==LANG) setLang(S.settings.lang);
    }
    if (ensureStart()) persist('plan');
    saveCache(); setSync('ok');
  }catch(e){
    setSync('offline');
    if (!Object.keys(S.recipes).length) toast('Couldn’t reach the server. Check your connection.');
  }
  render();
  if (!ME.name) UI.freshAccount=true;
  if (!ME.name || (PROFILE_COLS() && (!ME.country || !ME.city))) sheetName();
  setTimeout(maybeNews, 600);
  syncUses();
  if (POP_OK && api.ratingStats) loadRatingStats();
  if (POP_OK && api.myPhone) api.myPhone().then(ph=>{ ME.phone=ph; }).catch(()=>{});
  if (POP_OK && api.myFeedback) api.myFeedback().then(rows=>{ const seen=+(localStorage.getItem('prep.fbseen.'+ME.id)||0);
    const fresh=rows.filter(r=>r.reply && new Date(r.updated_at).getTime()>seen); if (fresh.length) setTimeout(()=>toast('💬 '+tr('The admin replied to your message — see Settings → Contact us')), 1500); }).catch(()=>{});
  if (ME.isAdmin){ await refreshReview(); if (/review|messages/.test(location.hash)){ const h=location.hash; try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} if (ME.name){ if (/messages/.test(h)) sheetInbox(); else sheetReview(); } } }
}
async function refreshReview(){
  if (!ME.isAdmin) return;
  try{ const d=await api.loadReview(); REVIEW={recipes:d.recipes||[], photos:d.photos||[], access:d.access||[], more:d.more||[], fbNew:d.fbNew||0, loaded:true}; Object.assign(NAMES, d.names||{}); }catch(e){}
  if (UI.sheet && UI.sheet.kind==='review') sheetReview(); else if (!UI.sheet) render();
}

/* ============ Shared recipe book ============ */
async function loadBook(force){
  if (BOOK.loading || (BOOK.ready && !force)) return;
  BOOK.loading=true;
  try{ const b=await api.loadBook(); BOOK.rows=b.rows; Object.assign(NAMES, b.names); BOOK.ready=true; BOOK.err=''; }
  catch(e){ BOOK.err='Couldn’t load the shared book. Pull down or try again in a moment.'; }
  BOOK.loading=false;
  if (!UI.sheet) render();
}
function nameOf(uid){ if (uid===ME.id) return 'you'; return NAMES[uid] || 'a friend'; }
function bookList(){
  const out=[];
  for (const row of BOOK.rows){
    if (row.user_id===ME.id) continue;
    const r=row.data||{}; if (r.title) out.push({...r, rid:row.id, owner:row.user_id});
  }
  for (const r of Object.values(S.recipes)) if (r.shared) out.push({...r, rid:r.id, owner:ME.id});
  return out;
}
function savedFromBook(owner,rid){ return Object.values(S.recipes).find(x=>x.from && x.from.uid===owner && x.from.rid===rid); }

/* ---- Photos: shrunk on the phone, stored in Supabase Storage ---- */
async function loadImage(file){
  const url=URL.createObjectURL(file);
  try{ return await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; }); }
  finally{ setTimeout(()=>URL.revokeObjectURL(url), 1000); }
}
async function shrinkImage(file, max=1200, q=0.8){
  const img=await loadImage(file);
  const sc=Math.min(1, max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas'); c.width=Math.round(img.naturalWidth*sc); c.height=Math.round(img.naturalHeight*sc);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',q));
  return { blob, dataUrl:c.toDataURL('image/jpeg',q) };
}
function isOurPhoto(url){ return /\/storage\/v1\/object\/public\/photos\//.test(String(url||'')); }
async function copyPhotoToMine(url){
  // keep your own copy so it survives if the friend deletes theirs
  try{ const res=await fetch(url); if (!res.ok) return url; const blob=await res.blob(); return await api.uploadPhoto(ME.id, blob); }catch(e){ return url; }
}
const blobToB64 = blob => new Promise((res,rej)=>{ const fr=new FileReader(); fr.onload=()=>res(String(fr.result).split(',')[1]); fr.onerror=rej; fr.readAsDataURL(blob); });

/* ============ Macros (estimated by Gemini from the ingredients) ============ */
function macroSig(r){ let s=(r.ingredients||[]).join('\n')+'|'+(r.servings||1), h=0; for (const c of s) h=(h*31+c.charCodeAt(0))>>>0; return h.toString(36); }
const ESTIMATING={};
function macroLine(m){ return m? `${Math.round(m.cal)} kcal · ${Math.round(m.p)}g protein` : ''; }
function aiErrorText(e){
  const s=String(e && e.message || '');
  if (/daily/i.test(s)) return 'The free daily AI limit was reached — it resets at 3 AM Eastern.';
  if (e && e.status===429 || /quota|rate|429/i.test(s)) return 'The free AI limit was reached — try again in a few minutes.';
  if (/not configured|GEMINI_API_KEY/i.test(s)) return 'AI isn’t set up yet (missing Gemini key).';
  return '';
}
async function estimateMacros(id, quiet){
  const r=S.recipes[id]; if (!r || !(r.ingredients||[]).length || !AI_ON || ESTIMATING[id]) return;
  ESTIMATING[id]=true; refreshMacroUI(id);
  try{
    const v=await api.ai('macros', { title:r.title, servings:r.servings||1, ingredients:r.ingredients });
    const ps=v && v.per_serving; const num=x=>{ const n=Number(x); return isFinite(n)&&n>=0? n:0; };
    if (!ps || !num(ps.kcal)) throw new Error('bad');
    const cur=S.recipes[id]; if (!cur) return;
    cur.macros={cal:num(ps.kcal), p:num(ps.protein), c:num(ps.carbs), f:num(ps.fat), fiber:num(ps.fiber), sig:macroSig(cur), at:Date.now(),
      note:String(v.assumptions||'').slice(0,300),
      items:(Array.isArray(v.items)?v.items:[]).slice(0,40).map(x=>({n:String(x.ingredient||'').slice(0,60), g:num(x.grams), k:num(x.kcal), p:num(x.protein)}))};
    persist(id);
  }catch(e){
    if (!quiet) toast(aiErrorText(e) || 'Couldn’t estimate macros. Try again.');
  }finally{ delete ESTIMATING[id]; refreshMacroUI(id); }
}
function refreshMacroUI(id){
  if (UI.sheet && UI.sheet.kind==='recipe' && UI.sheet.id===id){ const el=$('#macroZone'); if (el) el.innerHTML=macroBlock(S.recipes[id]); }
  else if (!UI.sheet) render();
}
function macroTiles(m){ return `<div class="macros"><div><b>${Math.round(+m.cal||0)}</b><small>KCAL</small></div><div><b>${Math.round(+m.p||0)}g</b><small>PROTEIN</small></div><div><b>${Math.round(+m.c||0)}g</b><small>CARBS</small></div><div><b>${Math.round(+m.f||0)}g</b><small>FAT</small></div></div>`; }
function macroBlock(r){
  if (!r) return '';
  const m=r.macros, stale=m && m.sig!==macroSig(r);
  const AIW = AI_ON && canWrite(r);
  if (ESTIMATING[r.id]) return `<div class="macro-box"><span>Estimating macros from the ingredients…</span><span class="spin dark"></span></div>`;
  if (!m){
    if (!(r.ingredients||[]).length) return '';
    return AIW? `<div class="macro-box"><span>Macros per serving</span><button class="btn lime sm" data-a="estimate" data-id="${esc(r.id)}">✨ Estimate</button></div>` : '';
  }
  const items=(m.items||[]).filter(x=>x.n);
  return macroTiles(m)+`
    <div class="mfine">${m.src && m.src!=='ai'? `Per serving (recipe makes ${esc(r.servings)}).` : `Per serving (recipe makes ${esc(r.servings)}) · fiber ${Math.round(m.fiber||0)}g · estimated from the ingredients, so treat it as a ballpark.`}
      ${stale? `<br><b style="color:var(--warn)">Ingredients changed since this estimate.</b>`:''}
      ${AIW? ` <a href="#" data-a="estimate" data-id="${esc(r.id)}">${stale?'Update estimate':'Recalculate'}</a>`:''}
      ${items.length? `<details><summary>How it was estimated</summary>${m.note? `<p>${esc(m.note)}</p>`:''}<table>${items.map(x=>`<tr><td>${esc(x.n)}${x.g? ` · ${Math.round(x.g)}g`:''}</td><td>${Math.round(x.k)} kcal · ${Math.round(x.p)}g P</td></tr>`).join('')}</table><p>Whole recipe totals, before dividing by servings.</p></details>`:''}</div>`;
}

/* ============ Recipe translation (each person sees recipes in their language) ============ */
const sleep = ms => new Promise(r=>setTimeout(r,ms));
function detectLang(r){
  const s=' '+[r.title, ...(r.ingredients||[]), ...(r.steps||[])].join(' ').toLowerCase()+' ';
  let pt=0, en=0;
  for (const w of [' de ',' com ',' para ',' ou ',' até ',' uma ',' colher',' chávena',' q.b',' azeite',' cebola',' alho',' frango',' mistura',' junta',' adiciona',' deixa',' minutos',' forno',' taça',' lume',' ovo',' leite ']) if (s.includes(w)) pt++;
  if (/[ãõçêâ]/.test(s)) pt+=2;
  for (const w of [' the ',' and ',' with ',' to ',' of ',' cup',' tbsp',' tsp',' minutes',' add ',' stir',' cook',' bake',' until ',' into ',' salt',' oven',' egg',' milk ']) if (s.includes(w)) en++;
  return pt>en? 'pt' : 'en';
}
function recipeLang(r){ return r.lang || (r._dl || (r._dl = detectLang(r))); }
function contentSig(r){ let s=[r.title,(r.ingredients||[]).join('\n'),(r.steps||[]).join('\n'),r.notes||'',(r.tags||[]).join(',')].join('§'), h=0; for (const c of s) h=(h*31+c.charCodeAt(0))>>>0; return h.toString(36); }
const TRCACHE = (()=>{ try{ return JSON.parse(localStorage.getItem('prep.trcache')||'{}'); }catch(e){ return {}; } })();
function saveTrCache(){ try{ localStorage.setItem('prep.trcache', JSON.stringify(TRCACHE)); }catch(e){} }
const SHOW_ORIGINAL = {};
function getTr(r, rid){ const t=(r.tr && r.tr[LANG]) || TRCACHE[rid+'|'+LANG]; return t && t.sig===contentSig(r)? t : null; }
// The recipe as this person should see it: translated when it's in the other language.
function V(r, rid){
  if (!r) return r; rid = rid || r.id;
  if (recipeLang(r)===LANG || SHOW_ORIGINAL[rid]) return r;
  const t=getTr(r, rid);
  if (t) return {...r, title:t.title||r.title, ingredients:(t.ingredients&&t.ingredients.length)? t.ingredients : r.ingredients,
    steps:(t.steps&&t.steps.length)? t.steps : r.steps, notes:t.notes!=null? t.notes : r.notes, tags:t.tags||r.tags, _translated:true};
  if (!AI_ON) return r;
  if (trOff) return {...r, _trError: trGlobal || TROFF_MSG()};
  const fail=TRFAIL[rid+'|'+LANG]; if (fail) return {...r, _trError: fail};
  queueTr(r, rid);
  return {...r, _translating:true};
}
const TRQ=[], TRQK=new Set(), TRFAIL={}; let trBusy=false, trPauseUntil=0, trOff=false, trToasted=false, trGlobal='';
const TROFF_MSG = () => LANG==='pt'? 'Tradução indisponível: atualiza a função de IA no Supabase (vê o guia).' : 'Translation unavailable: update the AI function in Supabase (see the guide).';
function trErrorText(e){
  const msg=String(e && e.message || ''); const st=e && e.status;
  if (st===401 || /sign in/i.test(msg)) return LANG==='pt'? 'A IA recusou o pedido (401). No Supabase, abre a função ai e desliga “Verify JWT”.' : 'The AI refused the request (401). In Supabase, open the ai function and turn off “Verify JWT”.';
  if (/not configured|GEMINI_API_KEY/i.test(msg)) return LANG==='pt'? 'Falta a chave GEMINI_API_KEY nos Secrets da função.' : 'The GEMINI_API_KEY secret is missing.';
  if (/Gemini error 40[03]/i.test(msg)) return LANG==='pt'? 'A chave do Gemini foi recusada — confirma a GEMINI_API_KEY.' : 'Gemini rejected the key — check GEMINI_API_KEY.';
  return (LANG==='pt'? 'Não foi possível traduzir: ' : 'Couldn’t translate: ') + (msg || 'erro desconhecido').slice(0,120);
}
function queueTr(r, rid){ const k=rid+'|'+LANG; if (trOff || TRQK.has(k)) return; TRQK.add(k); TRQ.push({r, rid, lang:LANG, k}); pumpTr(); }
let trBatchOK=true;  // the AI function can translate several recipes in one request
function applyTr(job, res){
  const arr=x=>Array.isArray(x)? x.map(String) : [];
  const r=job.r;
  const t={ title:String(res.title||r.title||''), ingredients:arr(res.ingredients), steps:arr(res.steps), notes:String(res.notes||''), tags:arr(res.tags).map(x=>x.toLowerCase()), sig:contentSig(r) };
  const own=S.recipes[job.rid];
  if (own && canWrite(own) && contentSig(own)===t.sig){ own.tr=Object.assign({}, own.tr||{}, {[job.lang]:t}); if (!own.lang) own.lang = job.lang==='pt'? 'en' : 'pt'; persist(job.rid); }
  else { TRCACHE[job.k]=t; saveTrCache(); }
  TRQK.delete(job.k); refreshAfterTr(job.rid);
}
const payloadOf = r => ({ title:r.title||'', ingredients:r.ingredients||[], steps:r.steps||[], notes:r.notes||'', tags:r.tags||[] });
async function pumpTr(){
  if (trBusy || !ME.id) return; trBusy=true;
  while (TRQ.length){
    if (Date.now()<trPauseUntil) await sleep(trPauseUntil-Date.now());
    // take up to 5 waiting recipes for the current language
    const batch=[];
    while (TRQ.length && batch.length<(trBatchOK?5:1)){ const j=TRQ.shift(); if (j.lang!==LANG){ TRQK.delete(j.k); continue; } batch.push(j); }
    if (!batch.length) continue;
    try{
      if (batch.length>1){
        const res=await api.ai('translate_many', { to:LANG, recipes:batch.map(j=>payloadOf(j.r)) });
        const list=(res && Array.isArray(res.recipes))? res.recipes : [];
        batch.forEach((j,i)=>{ if (list[i]) applyTr(j, list[i]); else { TRQK.delete(j.k); TRQ.push(j); TRQK.add(j.k); } });
      } else {
        const res=await api.ai('translate', { to:LANG, recipe:payloadOf(batch[0].r) });
        applyTr(batch[0], res);
      }
    }catch(e){
      const msg=String(e && e.message || '');
      if (/unknown task/i.test(msg) && batch.length>1){ trBatchOK=false; TRQ.unshift(...batch); continue; }
      if (/daily/i.test(msg)){ trOff=true; trGlobal = LANG==='pt'? 'Atingiste o limite diário gratuito da IA. Renova às 3h da manhã (hora de Indiana) — as restantes traduzem-se depois.' : 'The free daily AI limit was reached. It resets at 3 AM Eastern — the rest will translate after that.'; TRQ.length=0; TRQK.clear(); toast(trGlobal); refreshAfterTr(batch[0].rid); break; }
      if (e && e.status===429 || /rate|quota/i.test(msg)){ trPauseUntil=Date.now()+60000; TRQ.unshift(...batch); continue; }
      if (/unknown task/i.test(msg)){ trOff=true; trGlobal=''; TRQ.length=0; TRQK.clear(); refreshAfterTr(batch[0].rid); break; }
      if (e && e.status===401 || /sign in|not configured|GEMINI_API_KEY|Gemini error 40[03]/i.test(msg)){ trOff=true; trGlobal=trErrorText(e); TRQ.length=0; TRQK.clear(); toast(trGlobal); refreshAfterTr(batch[0].rid); break; }
      for (const j of batch){ TRFAIL[j.k]=trErrorText(e); TRQK.delete(j.k); refreshAfterTr(j.rid); }
      if (!trToasted){ trToasted=true; toast(trErrorText(e)); }
    }
    await sleep(1500);
  }
  trBusy=false;
}
let trRefreshT;
function refreshAfterTr(rid){
  clearTimeout(trRefreshT);
  trRefreshT=setTimeout(()=>{
    if (!UI.sheet) render();
    else if (UI.sheet.kind==='recipe' && UI.sheet.id===rid) sheetRecipe(rid, UI.sheet.sv, true);
    else if (UI.sheet.kind==='shared' && UI.sheet.rid===rid) sheetShared(UI.sheet.owner, rid, true);
  }, 250);
}

/* ============ Calendar export (.ics for Apple / Google Calendar) ============ */
const DEFAULT_TIMES={Breakfast:'08:00', Lunch:'12:30', Snack:'16:30', Dinner:'19:30', Prep:'10:00'};
const DURATION={Breakfast:30, Lunch:45, Snack:15, Dinner:45, Prep:120};
function isIOS(){ return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1); }
function icsEsc(s){ return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'); }
function icsFold(line){ const out=[]; let cur=''; for (const ch of line){ if (new TextEncoder().encode(cur+ch).length>73){ out.push(cur); cur=' '+ch; } else cur+=ch; } out.push(cur); return out.join('\r\n'); }
function icsDate(dayKey, hhmm, addMin){ const d=parseYmd(dayKey); const [h,m]=hhmm.split(':').map(Number); d.setHours(h, m+(addMin||0), 0, 0);
  const p=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`; }
function buildICS(wk, opts){
  const week=getWeek(wk,false); const times=Object.assign({}, DEFAULT_TIMES, S.settings.mealTimes||{});
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Prep//Meal planner//PT','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Prep'];
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  week.days.forEach((list,di)=>list.forEach(e=>{
    const r0=S.recipes[e.rid]; if (!r0) return; const r=V(r0);
    const slot=e.batch? 'Prep' : (e.slot||'Dinner');
    if (slot==='Prep' && !opts.prep) return;
    const dk=addDays(wk,di), t=times[slot]||'12:00';
    const title = e.batch? `🍳 ${tr('Cook')}: ${r.title} (${e.servings} ${tr('portions')})` : `${tr(slot)}: ${r.title}`;
    const desc=[];
    if (!e.batch && r0.macros) desc.push(`${Math.round(r0.macros.cal)} kcal · P ${Math.round(r0.macros.p)}g · C ${Math.round(r0.macros.c)}g · G ${Math.round(r0.macros.f)}g (${tr('per serving')})`);
    desc.push(`${e.servings} ${tr(e.servings==1?'portion':'portions')}`);
    if (e.batch){
      const f=e.servings/(r0.servings||1);
      desc.push('', tr('Ingredients')+':', ...(r.ingredients||[]).map(l=>{ const p=parseIng(l); return '• '+(p.amt!=null? fmtAmount(p.amt*f,p.unit)+' ' : '')+stripQty(l,p); }));
      if ((r.steps||[]).length) desc.push('', tr('Steps')+':', ...r.steps.map((s,i)=>`${i+1}. ${s}`));
    }
    lines.push('BEGIN:VEVENT', `UID:${e.id}-${dk}@prep`, `DTSTAMP:${stamp}`, `DTSTART:${icsDate(dk,t)}`, `DTEND:${icsDate(dk,t,DURATION[slot]||30)}`,
      icsFold('SUMMARY:'+icsEsc(title)), icsFold('DESCRIPTION:'+icsEsc(desc.join('\n'))));
    if (opts.alarm) lines.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(title),'TRIGGER:-PT30M','END:VALARM');
    lines.push('END:VEVENT');
  }));
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
function sheetCalendar(){
  const t=Object.assign({}, DEFAULT_TIMES, S.settings.mealTimes||{});
  UI.cal=UI.cal||{prep:true, alarm:false};
  openSheet(`<h2>📅 ${tr('Add to calendar')}</h2><p class="sub">${weekLabel(UI.week)}</p>
    <form data-f="calSave">
    <label class="lb">${tr('Meal times')}</label>
    <div class="two">${['Breakfast','Lunch','Snack','Dinner','Prep'].map(s=>`<label class="meta">${s==='Prep'? '🍳 '+tr('Cooking'):tr(s)}<input class="field" type="time" name="t-${s}" value="${t[s]}"></label>`).join('')}</div>
    <label class="row mt" style="gap:10px"><input type="checkbox" name="prep" ${UI.cal.prep?'checked':''} style="width:20px;height:20px"> <span>${tr('Include cooking sessions (with the ingredients and steps)')}</span></label>
    <label class="row mt" style="gap:10px"><input type="checkbox" name="alarm" ${UI.cal.alarm?'checked':''} style="width:20px;height:20px"> <span>${tr('Reminder 30 min before')}</span></label>
    <div class="row mt"><button class="btn primary block" type="submit">⬇️ ${tr('Download calendar file')}</button></div></form>
    <p class="note">${tr('iPhone: open the file and tap “Add All” to put the meals in Apple Calendar. Google Calendar: on a computer, go to Settings → Import & export → Import and choose the file. If you change the plan, download it again — events are updated, not duplicated, in Apple Calendar.')}</p>`, {kind:'cal'});
}
function downloadFile(name, text, type){
  const blob=new Blob([text], {type}); const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url), 4000);
}

/* ============ Apple Health (through an Apple Shortcut) ============ */
// Websites can't write to Apple Health, so Prep hands the numbers to a Shortcut called "Prep Health" that logs them.
function dayTotals(wk, di){ const week=getWeek(wk,false); const t={kcal:0,protein:0,carbs:0,fat:0, meals:[]};
  (week.days[di]||[]).forEach(e=>{ if (e.batch) return; const r=S.recipes[e.rid]; const m=r&&r.macros; if (!m) return; t.kcal+=m.cal; t.protein+=m.p; t.carbs+=m.c; t.fat+=m.f; t.meals.push(V(r).title); });
  for (const k of ['kcal','protein','carbs','fat']) t[k]=Math.round(t[k]); return t; }
function sendToHealth(payload){
  const name=S.settings.healthShortcut||'Prep Health';
  location.href=`shortcuts://run-shortcut?name=${encodeURIComponent(name)}&input=text&text=${encodeURIComponent(JSON.stringify(payload))}`;
}
function sheetHealth(){
  const todayIdx=Math.round((parseYmd(ymd(new Date()))-parseYmd(UI.week))/864e5);
  const rows=DAYS.map((d,i)=>{ const t=dayTotals(UI.week,i); if (!t.kcal) return '';
    return `<div class="gi" style="cursor:default"><div class="nm"><span>${d} ${parseYmd(addDays(UI.week,i)).getDate()}${i===todayIdx?' · '+tr('Today'):''}</span><small>${t.kcal} kcal · P ${t.protein}g · C ${t.carbs}g · G ${t.fat}g</small></div>
      <button class="btn sm" data-a="healthDay" data-i="${i}">❤️ ${tr('Log')}</button></div>`; }).join('');
  openSheet(`<h2>❤️ ${tr('Apple Health')}</h2>
    <p class="sub">${tr('Logs the macros of a day’s planned meals (one serving each) into Apple Health, through the Shortcuts app.')}</p>
    <div class="list mt">${rows || `<p class="note">${tr('No planned meals with macros this week.')}</p>`}</div>
    <p class="note">${tr('First time: create the “Prep Health” shortcut on your iPhone (see the guide). Log each day once, ideally at the end of the day — logging twice adds it twice.')}</p>
    <div class="row mt" style="justify-content:center"><button class="btn sm" data-a="help" data-v="health">❓ ${L2('Como configurar e resolver erros','How to set it up and fix errors')}</button></div>`, {kind:'health'});
}

/* ============ At home (fridge / pantry / freezer) ============ */
const LOCS=[['fridge','Fridge','🧊'],['pantry','Pantry','🥫'],['freezer','Freezer','❄️']];
function locLabel(k){ const L=LOCS.find(l=>l[0]===k)||LOCS[1]; return LANG==='pt'? {fridge:'Frigorífico',pantry:'Despensa',freezer:'Congelador'}[L[0]] : L[1]; }
function pantry(){ if (!Array.isArray(S.settings.pantry)) S.settings.pantry=[]; return S.settings.pantry; }
function tokens(k){ return String(k||'').split(' ').filter(w=>w.length>1); }
function homeKeys(){ return pantry().map(x=>normName(parseIng(x.name).name||x.name)||normName(x.name)).filter(Boolean); }
function haveMatch(key, keys){
  if (!key) return false; const kt=tokens(key);
  return keys.some(h=>{ if (h===key) return true; const ht=tokens(h); if (!ht.length||!kt.length) return false;
    return ht.every(w=>kt.includes(w)) || kt.every(w=>ht.includes(w)); });
}
function guessLoc(key, aisle){
  aisle=aisle||aisleOf(key, new Set());
  return aisle==='Frozen'? 'freezer' : ['Produce','Meat & Seafood','Dairy & Eggs'].includes(aisle)? 'fridge' : 'pantry';
}
function daysLeft(exp){ if (!exp) return null; return Math.round((parseYmd(exp)-parseYmd(ymd(new Date())))/864e5); }
function expiringItems(within){ return pantry().filter(x=>x.exp && daysLeft(x.exp)<=within).sort((a,b)=>a.exp.localeCompare(b.exp)); }
function expBadge(x){
  const d=daysLeft(x.exp); if (d==null) return '';
  const cls=d<0? 'bad' : d<=3? 'soon' : 'ok';
  const txt=d<0? tr('expired') : d===0? tr('today') : d===1? tr('tomorrow') : d<=7? `${d} ${tr('days')}` : parseYmd(x.exp).toLocaleDateString(LANG==='pt'?'pt-PT':'en-US',{day:'numeric',month:'short'});
  return `<span class="exp ${cls}">${d<=3?'⏰ ':''}${esc(txt)}</span>`;
}
// recipes that use the ingredients that are running out
function useFirstRecipes(items){
  const keys=items.map(x=>normName(parseIng(x.name).name||x.name)||normName(x.name)).filter(Boolean);
  return cookable('').map(c=>{ const r=c.r, orig=r.ingredients||[], shown=V(r).ingredients||orig; let hits=0;
      shown.forEach((line,i)=>{ const a=parseIng(line), b=parseIng(orig[i]||''); if (haveMatch(a.key,keys)||haveMatch(b.key,keys)) hits++; });
      return {...c, hits}; }).filter(c=>c.hits).sort((a,b)=>b.hits-a.hits || b.score-a.score).slice(0,6);
}
function sheetExp(id){
  const x=pantry().find(y=>y.id===id); if (!x) return; UI.expFor=id;
  openSheet(`<h2 data-notr>📅 ${esc(x.name)}</h2><p class="sub">${tr('When does it go off? Prep warns you 3 days before and suggests recipes to use it.')}</p>
    <form data-f="homeExp"><input class="field mt" type="date" name="exp" value="${esc(x.exp||'')}">
    <div class="row mt" style="gap:8px"><button class="btn primary block" type="submit">${tr('Save')}</button></div></form>
    ${x.exp? `<div class="row mt" style="justify-content:center"><button class="btn ghost sm" data-a="expClear" data-id="${esc(id)}">${tr('Remove date')}</button></div>`:''}`, {kind:'exp'});
}
function addHome(names, loc, exp){
  const P=pantry(), keys=new Set(homeKeys()); let n=0;
  for (let raw of names){ raw=String(raw||'').trim(); if (!raw) continue;
    const k=normName(parseIng(raw).name||raw)||normName(raw); if (!k || keys.has(k)) continue;
    keys.add(k); const it={id:uid('h'), name:raw.replace(/^\w/,c=>c.toUpperCase()), loc:loc||guessLoc(k), added:Date.now()}; if (exp) it.exp=exp; P.push(it); n++; }
  if (n) persist('settings'); return n;
}
// Rank saved recipes by how much of them you already have
function cookable(type){
  const keys=homeKeys(), staples=staplesSet(); if (!keys.length) return [];
  const out=[];
  for (const r of allRecipes()){
    if (type && !mealTypes(r).includes(type)) continue;
    const vr=V(r), orig=r.ingredients||[], shown=vr.ingredients||orig;
    let total=0, have=0; const missing=[];
    shown.forEach((line,i)=>{ const a=parseIng(line), b=parseIng(orig[i]||'');
      if (!a.key && !b.key) return;
      if (staples.has(a.key)||staples.has(b.key)) return;
      total++;
      if (haveMatch(a.key,keys)||haveMatch(b.key,keys)) have++; else missing.push(a.name||a.key); });
    if (!total || !have) continue;
    out.push({r, have, total, missing, score:have/total + have*0.01});
  }
  return out.sort((a,b)=>b.score-a.score).slice(0,25);
}
function viewHome(){
  const P=pantry();
  let html=header('At home');
  html+=`<p class="sub" style="margin:-6px 0 12px">${tr('List what you have and Prep finds recipes you can make — or creates a new one.')}</p>`;
  const loc=UI.hloc||'fridge';
  html+=`<form class="day" data-f="homeAdd" style="padding:12px">
    <div class="seg">${LOCS.map(([k,l,e])=>`<button type="button" data-a="hLoc" data-v="${k}" class="${k===loc?'on':''}" data-notr>${e} ${locLabel(k)}</button>`).join('')}</div>
    <div class="row mt" style="gap:8px"><input id="homeIn" class="search" style="flex:1" placeholder="${tr('e.g. chicken, eggs, spinach')}" autocomplete="off"><button class="btn primary" type="submit">${tr('Add')}</button></div>
    <div class="row mt" style="gap:8px;align-items:center"><label for="homeExpIn" class="meta" style="white-space:nowrap">📅 ${tr('Use by (optional)')}</label><input id="homeExpIn" class="field" type="date" style="flex:1;padding:8px 10px"></div>
    <p class="note" style="margin-top:6px">${tr('Separate several with commas. The date applies to everything you add now.')}</p></form>`;
  const urgent=expiringItems(3);
  if (urgent.length){
    const recs=useFirstRecipes(urgent);
    html+=`<div class="day usefirst"><div class="day-h"><div class="d">⏰ ${tr('USE FIRST')} <b>${urgent.length}</b></div></div>
      <div class="tags" style="flex-wrap:wrap;padding:4px 0 2px">${urgent.map(x=>`<button class="tag" data-a="hExp" data-id="${x.id}" data-notr>${esc(x.name)} ${expBadge(x)}</button>`).join('')}</div>
      ${recs.length? `<div class="list mt">${recs.map(({r,hits,have,total})=>`<div class="gi" data-a="openRecipe" data-id="${esc(r.id)}"><div class="thumb" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;${artStyle(r.photo,r.id)}">${r.photo?'':recipeEmoji(r)}</div>
        <div class="nm"><span data-notr>${esc(V(r).title)}</span><small>${tr('Uses')} ${hits} ${tr(hits===1?'of these':'of these')} · ${tr('you have')} ${have}/${total}</small></div><button class="btn sm" data-a="planRecipe" data-id="${esc(r.id)}">${tr('Plan it')}</button></div>`).join('')}</div>`
      : `<p class="note">${tr('None of your recipes use these yet.')}${AI_ON? ' '+tr('Try “Create recipe” below.'):''}</p>`}</div>`;
  }
  if (!P.length){
    html+=`<div class="empty"><div class="e">🧺</div><h3>${tr('Nothing listed yet')}</h3><p>${tr('Add what’s in your fridge, pantry and freezer. After shopping, you can also add everything you ticked on the grocery list in one tap.')}</p></div>`;
    return html;
  }
  for (const [k,l,e] of LOCS){
    const items=P.filter(x=>(x.loc||'pantry')===k).sort((a,b)=>a.name.localeCompare(b.name));
    if (!items.length) continue;
    html+=`<div class="day"><div class="day-h"><div class="d" data-notr>${e} ${locLabel(k).toUpperCase()} <b>${items.length}</b></div><button class="mini" style="width:auto;padding:0 10px;font-size:12px" data-a="hClear" data-v="${k}">${tr('Clear')}</button></div>
      <div class="tags" style="flex-wrap:wrap;padding:4px 0 2px">${items.map(x=>`<span class="tag" data-notr style="display:inline-flex;gap:6px;align-items:center">${esc(x.name)}${expBadge(x)}<button data-a="hExp" data-id="${x.id}" aria-label="Use-by date" style="border:0;background:none;padding:0;cursor:pointer;font-size:12px">📅</button><button data-a="hMove" data-id="${x.id}" aria-label="Move" style="border:0;background:none;padding:0;cursor:pointer;font-size:12px">↔</button><button data-a="hDel" data-id="${x.id}" aria-label="Remove" style="border:0;background:none;padding:0;cursor:pointer;color:var(--muted)">✕</button></span>`).join('')}</div></div>`;
  }
  // What can I make
  const type=UI.htype||'';
  const list=cookable(type);
  html+=`<h3 class="mt">🍳 ${tr('What can I make?')}</h3>${typeChips(type,'hType')}`;
  if (!list.length) html+=`<p class="note">${tr('None of your recipes use these ingredients yet. Try creating one with AI below.')}</p>`;
  const shown=UI.hmore? list : list.slice(0,10);
  if (list.length) html+=`<div class="list">${shown.map(({r,have,total,missing})=>`<div class="gi" data-a="openRecipe" data-id="${esc(r.id)}">
      <div class="thumb" style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;flex:none;${artStyle(r.photo,r.id)}">${r.photo?'':recipeEmoji(r)}</div>
      <div class="nm"><span data-notr>${esc(V(r).title)}</span><small>${have===total? '✅ '+tr('You have everything') : `${tr('You have')} ${have}/${total} · ${tr('missing')}: <span data-notr>${esc(missing.slice(0,4).join(', '))}${missing.length>4?'…':''}</span>`}</small></div>
      <button class="btn sm" data-a="planRecipe" data-id="${esc(r.id)}">${tr('Plan it')}</button></div>`).join('')}</div>`;
  if (list.length>10) html+=`<div class="row mt" style="justify-content:center"><button class="btn ghost sm" data-a="hMore">${UI.hmore? tr('Show fewer') : tr('Show more')+' ('+(list.length-10)+')'}</button></div>`;
  if (AI_ON){
    const m=UI.hmeal||'main';
    html+=`<div class="day mt" style="padding:14px"><h3 style="margin:0 0 4px">✨ ${tr('Create a new recipe with what I have')}</h3>
      <p class="note" style="margin:0 0 8px">${tr('The AI invents a recipe from your list. You can check it and save it like any other recipe.')}</p>
      <div class="seg">${[['breakfast','Breakfast'],['main','Lunch/Dinner'],['snack','Snack']].map(([k,l])=>`<button data-a="hMeal" data-v="${k}" class="${k===m?'on':''}">${tr(l)}</button>`).join('')}</div>
      <label class="row mt" style="gap:8px;align-items:center"><input type="checkbox" id="hStrict" ${UI.hstrict===false?'':'checked'}> <span>${tr('Only what I have (plus salt, oil, spices)')}</span></label>
      <button class="btn lime block mt" id="hAiBtn" data-a="hAI">✨ ${tr('Create recipe')}</button></div>`;
  }
  return html;
}
async function homeAI(){
  const btn=$('#hAiBtn'); const strict=!!($('#hStrict')||{}).checked; UI.hstrict=strict;
  btn.disabled=true; btn.innerHTML='<span class="spin"></span> '+tr('Creating…');
  try{
    const avoid=allRecipes().map(r=>V(r).title).slice(0,40);
    const urg=new Set(expiringItems(3).map(x=>x.id));
    const val=await api.ai('pantry', { items:pantry().slice().sort((a,b)=>(urg.has(b.id)?1:0)-(urg.has(a.id)?1:0)).map(x=>urg.has(x.id)? x.name+' (USE FIRST — expires soon)' : x.name), meal:UI.hmeal||'main', strict, lang:LANG, servings:S.settings.servings>1? 4 : 2, avoid });
    if (!val || val.error) throw new Error((val&&val.error)||'No recipe');
    const r=recipeFromAI(val); r.tags=[...new Set([...(r.tags||[]), LANG==='pt'?'despensa':'pantry'])]; r.lang=LANG;
    sheetEditor(r); toast(tr('Check it over, then save'));
  }catch(e){ btn.disabled=false; btn.textContent='✨ '+tr('Create recipe'); toast(aiErrorText(e) || tr('Couldn’t create a recipe — try again.')); }
}

/* ============ Grocery list ============ */
function staplesSet(){ return new Set((String(S.settings.staples||'')+', sal, pimenta, água, spray de azeite, sal e pimenta').split(',').map(x=>normName(x)).filter(Boolean)); }
function weekMeals(wk){
  const week=getWeek(wk,false); const out=[];
  week.days.forEach((list,di)=>list.forEach(e=>{ const r=S.recipes[e.rid]; if (r && !e.leftover) out.push({e,r,di}); }));
  return out;
}
// Batch cooking: one "cook" entry (batch:true) and portion entries that point to it (leftover:true, of:cookId)
function batchUsed(week, cookId){ let n=0; week.days.forEach(l=>l.forEach(x=>{ if (x.of===cookId) n+=(+x.servings||0); })); return n; }
function findEntry(week, id){ for (let di=0; di<7; di++){ const e=week.days[di].find(x=>x.id===id); if (e) return {e, di}; } return null; }
function weekBatches(week){ const out=[]; week.days.forEach((l,di)=>l.forEach(e=>{ if (e.batch) out.push({e, di, used:batchUsed(week,e.id)}); })); return out; }
function buildGrocery(wk){
  const meals=weekMeals(wk); const items={};
  for (const {e,r} of meals){
    const factor=(e.servings||r.servings||1)/(r.servings||1);
    const vr=V(r);
    for (const line of (vr.ingredients||[])){
      const p=parseIng(line); if (!p.key) continue;
      const it=items[p.key] || (items[p.key]={key:p.key, name:p.name, parts:{}, noAmt:false, from:new Set(), units:new Set()});
      it.from.add(vr.title);
      if (p.unit) it.units.add(p.unit);
      if (p.amt==null){ it.noAmt=true; continue; }
      const a=p.amt*factor, U=p.unit? UNITS[p.unit]:null;
      if (U && U.f){ const pt=it.parts[U.fam] || (it.parts[U.fam]={fam:U.fam, base:0, unit:p.unit}); pt.base+=a*U.f; }
      else { const fam=p.unit||'count'; const pt=it.parts[fam] || (it.parts[fam]={fam, n:0, unit:p.unit}); pt.n+=a; }
    }
  }
  const staples=staplesSet(), hk=homeKeys();
  const list=Object.values(items).map(it=>{
    const parts=Object.values(it.parts).map(pt=>{
      if (pt.fam==='vol'||pt.fam==='wt'){ const [v,u]=bestUnit(pt.fam, pt.base, pt.unit); return fmtAmount(v,u); }
      // you can't buy half an onion or half a can: round whole items up
      const n = ['pinch','dash','handful','sprig'].includes(pt.unit) ? pt.n : Math.ceil(pt.n-1e-9);
      return fmtAmount(n, pt.unit);
    }).filter(Boolean);
    const aisle=aisleOf(it.key, it.units);
    return {key:it.key, name:it.name, qty:parts.join(' + '), aisle, emoji:emojiOf(it.key,aisle), from:[...it.from], staple:staples.has(it.key), home:haveMatch(it.key,hk)};
  });
  return {meals, list};
}

/* ============ Rendering ============ */
const main=$('#main');
function render(){
  if (UI.tab==='plan' || UI.tab==='grocery') ensureWeek();
  const ae=document.activeElement; let f=null;
  if (ae && ae.id && main.contains(ae)) f={id:ae.id, s:ae.selectionStart, e:ae.selectionEnd};
  main.innerHTML = UI.tab==='plan'? viewPlan() : UI.tab==='recipes'? viewRecipes() : UI.tab==='home'? viewHome() : viewGrocery();
  if (f){ const el=document.getElementById(f.id); if (el){ el.focus(); try{ el.setSelectionRange(f.s,f.e); }catch(e){} } }
  document.querySelectorAll('#tabs button').forEach(b=>{ b.classList.toggle('on', b.dataset.t===UI.tab); const l=b.dataset.label||(b.dataset.label=b.lastChild.nodeValue); b.lastChild.nodeValue=LANG==='pt'? tr(l) : l; });
}
function ensureWeek(){ if (!UI.week) UI.week=weekKey(new Date()); }

function header(title, sub){
  const status = SYNC==='ok'? '<span class="chip-status">☁︎ Synced</span>' : '<span class="chip-status" title="Changes are saved on this phone and will sync when you’re back online">⏳ Offline</span>';
  return `<div class="top"><div><h1>${title}</h1>${sub?`<p class="sub">${sub}</p>`:''}</div>
    <div class="row">${status}${ME.isAdmin && REVIEW.fbNew? `<button class="icon-btn" data-a="inbox" aria-label="Messages" style="position:relative">💬<span class="nbadge">${REVIEW.fbNew}</span></button>`:''}${ME.isAdmin && reviewCount()? `<button class="icon-btn" data-a="review" aria-label="Approvals" style="position:relative">🛡️<span class="nbadge">${reviewCount()}</span></button>`:''}<button class="icon-btn" data-a="settings" aria-label="Settings">⚙️</button></div></div>`;
}
function weekNav(){
  return `<div class="weeknav"><button data-a="wk" data-d="-1" aria-label="Previous week">‹</button>
    <div class="lbl"><small>${relWeek(UI.week)}</small><b>${weekLabel(UI.week)}</b></div>
    <button data-a="wk" data-d="1" aria-label="Next week">›</button></div>`;
}

function weekMacros(week){
  let t={cal:0,p:0,c:0,f:0}, meals=0, miss=0; const days=new Set();
  week.days.forEach((list,di)=>list.forEach(e=>{ const r=S.recipes[e.rid]; if (!r || e.batch) return; meals++;
    const m=r.macros; if (!m){ miss++; return; } t.cal+=m.cal; t.p+=m.p; t.c+=m.c; t.f+=m.f; days.add(di); }));
  if (!meals) return '';
  if (!t.cal) return `<div class="macro-box" style="margin:0 0 10px"><span>Weekly macros appear once your recipes have estimates.</span>${AI_ON?`<button class="btn lime sm" data-a="tab" data-t="recipes">Estimate</button>`:''}</div>`;
  const nd=days.size||1;
  return `<div class="day"><div class="day-h"><div class="d">WEEK TOTAL <b>· per person</b></div><span class="daymac">${meals} meal${meals===1?'':'s'}</span></div>
    ${macroTiles({cal:t.cal,p:t.p,c:t.c,f:t.f}).replace('class="macros"','class="macros" style="margin-top:4px"')}
    ${goals().kcal? `<div class="mfine">🎯 ${tr('Goal')}: <b>${goals().kcal.toLocaleString()} kcal${goals().protein? ' · '+goals().protein+'g protein':''}</b> · <a href="#" data-a="goalsOpen">${tr('change')}</a></div>`:''}
    <div class="mfine">Average per planned day (${nd}): <b>${Math.round(t.cal/nd).toLocaleString()} kcal · ${Math.round(t.p/nd)}g protein · ${Math.round(t.c/nd)}g carbs · ${Math.round(t.f/nd)}g fat</b>.
    Counts one serving of every meal, leftovers included${miss? ` · ${miss} meal${miss===1?'':'s'} without macros not counted`:''}.</div></div>`;
}
function viewPlan(){
  const week=getWeek(UI.week,false);
  const meals=weekMeals(UI.week);
  const servings=meals.reduce((a,m)=>a+(m.e.servings||0),0);
  const filled=week.days.filter(d=>d.length).length;
  const todayKey=ymd(new Date());
  let html=header('Meal plan') + weekNav();
  html+=`<div class="summary"><div><div class="big">${meals.length} <span style="font-size:16px;font-weight:600">meal${meals.length===1?'':'s'} to cook</span></div>
      <small>${servings} servings · ${filled}/7 days planned</small><div class="bar"><i style="width:${Math.round(filled/7*100)}%"></i></div></div>
      <div style="display:flex;flex-direction:column;gap:6px"><button class="btn lime sm" data-a="autoplan">✨ Auto-plan</button>
      ${meals.length? `<button class="btn sm" style="background:rgba(255,255,255,.12);color:#fff;box-shadow:none" data-a="tab" data-t="grocery">🛒 List</button>`:''}</div></div>`;
  if ((isIOS() || /Android/i.test(navigator.userAgent)) && !isStandalone() && !(()=>{ try{ return localStorage.getItem('prep.a2hs.hide'); }catch(e){ return 1; } })())
    html+=`<div class="macro-box a2hs" style="margin:0 0 10px"><span>📱 ${L2('Põe o Prep no ecrã principal para o abrires como uma app.','Add Prep to your home screen to open it like an app.')}</span><span style="display:flex;gap:6px"><button class="btn lime sm" data-a="help" data-v="home">${L2('Ver como','Show me')}</button><button class="mini" data-a="a2hsHide" aria-label="Close">✕</button></span></div>`;
  const urgent=expiringItems(3);
  if (urgent.length) html+=`<div class="macro-box" style="margin:0 0 10px"><span>⏰ ${urgent.length} ${tr(urgent.length===1?'ingredient at home is running out':'ingredients at home are running out')}: <span data-notr>${esc(urgent.slice(0,3).map(x=>x.name).join(', '))}${urgent.length>3?'…':''}</span></span><button class="btn lime sm" data-a="tab" data-t="home">${tr('See recipes')}</button></div>`;
  html+=weekMacros(week);
  const G0=goals(); if (!G0.kcal && !G0.protein && meals.length) html+=`<p class="note" style="text-align:right;margin:-4px 0 8px"><a href="#" data-a="goalsOpen">🎯 ${tr('Set daily macro goals')}</a></p>`;
  week.days.forEach((list,di)=>{
    const dk=addDays(UI.week,di); const d=parseYmd(dk);
    const items=[...list].sort((a,b)=>slotIdx(a.slot)-slotIdx(b.slot));
    let kc=0, pr=0, miss=0; items.filter(e=>!e.batch).forEach(e=>{ const m=S.recipes[e.rid] && S.recipes[e.rid].macros; if (m){ kc+=m.cal; pr+=m.p; } else miss++; });
    const G=goals();
    const dm = kc? `<span class="daymac" title="Per person, one serving of each meal">≈ ${Math.round(kc).toLocaleString()} kcal · ${Math.round(pr)}g protein${miss?' +':''}</span>` : '';
    const gb = kc && (G.kcal||G.protein)? `<div class="gbars">${goalBar(kc,G.kcal,' kcal','🔥')}${goalBar(pr,G.protein,' g','💪')}</div>` : '';
    html+=`<div class="day ${dk===todayKey?'today':''}"><div class="day-h"><div class="d">${DAYS[di].toUpperCase()} <b>${d.getDate()}</b>${di===0?' <span class="pill left">Prep day</span>':''}${dk===todayKey?' <span class="pill">Today</span>':''}</div>${G.kcal||G.protein? '' : dm}</div>${gb}`;
    for (const e of items){
      const r=S.recipes[e.rid];
      const title=r? V(r).title : 'Deleted recipe';
      html+=`<div class="entry" data-a="entry" data-di="${di}" data-id="${esc(e.id)}">
        <div class="thumb" style="${artStyle(r&&r.photo,e.rid)}">${r? (r.photo?'':recipeEmoji(r)):'❔'}</div>
        <div class="t"><b data-notr>${esc(title)}</b><small>${e.batch? `🍳 <span>${tr('Cook')}</span> ${e.servings} <span>${tr(e.servings==1?'portion':'portions')}</span> · <span>${batchUsed(week,e.id)}/${e.servings} ${tr('planned')}</span>`
          : e.of? `<span>${tr(e.slot||'Dinner')}</span> · ${e.servings} <span>${tr(e.servings==1?'portion':'portions')}</span> <span class="pill left">${tr('Batch')}</span>`
          : e.leftover? `${esc(e.slot||'Dinner')} <span class="pill left">Leftovers</span>` : `${esc(e.slot||'Dinner')} · ${e.servings} serving${e.servings==1?'':'s'}`}</small></div>
        <button class="mini" data-a="swap" data-di="${di}" data-id="${esc(e.id)}" aria-label="Swap">↻</button></div>`;
    }
    html+=`<button class="add-meal" data-a="addMeal" data-di="${di}">＋ Add meal</button></div>`;
  });
  html+=`<div class="row wrap" style="justify-content:center;margin-top:6px;gap:8px">${week.days.some(l=>l.length)? `<button class="btn sm" data-a="tplSave">💾 ${tr('Save as template')}</button>`:''}<button class="btn sm" data-a="tplOpen">📋 ${tr('Templates')}${templates().length? ' · '+templates().length:''}</button></div>`;
  if (week.days.some(l=>l.length)) html+=`<div class="row wrap" style="justify-content:center;margin-top:6px;gap:8px"><button class="btn sm" data-a="calOpen">📅 ${tr('Add to calendar')}</button>${isIOS()? `<button class="btn sm" data-a="healthWeek">❤️ ${tr('Apple Health')}</button>`:''}<button class="btn ghost sm" data-a="clearWeek">Clear this week</button></div>`;
  return html;
}

function allTags(){ const s=new Set(); allRecipes().forEach(r=>(r.tags||[]).forEach(t=>s.add(t))); return [...s].sort(); }
function viewRecipes(){
  const recipes=allRecipes();
  const mineN=recipes.filter(isMine).length, favN=recipes.filter(isFav).length;
  let html=header('Recipes');
  html+=`<div class="row"><div class="sbox"><input id="q" class="search" type="search" enterkeyhint="search" placeholder="Search recipes or ingredients" value="${esc(UI.q)}" data-in="q" autocomplete="off"><button type="button" class="sclear ${UI.q?'':'hide'}" data-a="clearQ" aria-label="Clear search">✕</button></div></div>`;
  html+=`<div class="tags"><button class="tag ${!UI.rf?'on':''}" data-a="rf" data-v="">📖 ${tr('All')} · ${recipes.length}</button>${popRank().length? `<button class="tag ${UI.rf==='pop'?'on':''}" data-a="rf" data-v="pop">🔥 ${tr('Popular')}</button>`:''}<button class="tag ${UI.rf==='fav'?'on':''}" data-a="rf" data-v="fav">★ ${tr('Favorites')} · ${favN}</button>${!ME.isAdmin || mineN<recipes.length? `<button class="tag ${UI.rf==='mine'?'on':''}" data-a="rf" data-v="mine">👤 ${tr('Added by me')} · ${mineN}</button>`:''}</div>`;
  html+=typeChips(UI.mtype||'', 'mtype');
  html+=`<div class="row mt"><button class="btn primary sm" data-a="newRecipe">＋ New recipe</button><button class="btn sm" data-a="importRecipe">✨ Import</button></div>`;
  if (!recipes.length){
    return html+`<div class="empty"><div class="e">📖</div><h3>No recipes yet</h3><p>Add your own, paste one from a website or a video caption, or start with a few meal-prep friendly ones.</p>
      <button class="btn lime" data-a="starters">Add 6 starter recipes</button></div>`;
  }
  const needM=recipes.filter(r=>canWrite(r) && (r.ingredients||[]).length && (!r.macros || r.macros.sig!==macroSig(r))).length;
  if (needM && AI_ON) html+=`<div class="macro-box"><span>${needM} recipe${needM===1?'':'s'} without macros</span><button class="btn lime sm" data-a="estimateAll">✨ Estimate all</button></div>`;
  const tags=allTags();
  if (tags.length) html+=`<div class="tags" style="padding-top:2px"><button class="tag ${!UI.tag?'on':''}" data-a="tag" data-v="">All tags</button>${tags.map(t=>`<button class="tag ${UI.tag===t?'on':''}" data-a="tag" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
  const q=UI.q.trim().toLowerCase();
  let list=recipes.filter(r=>{
    if (UI.mtype && !mealTypes(r).includes(UI.mtype)) return false;
    if (UI.rf==='fav' && !isFav(r)) return false;
    if (UI.rf==='mine' && !isMine(r)) return false;
    if (UI.rf==='pop' && !isPopular(r)) return false;
    if (UI.tag && UI.tag!=='★' && !(r.tags||[]).includes(UI.tag)) return false;
    if (!q) return true;
    const v=V(r);
    return [r.title, v.title].some(x=>(x||'').toLowerCase().includes(q)) || (r.tags||[]).some(t=>t.includes(q)) || (r.ingredients||[]).concat(v.ingredients||[]).some(i=>i.toLowerCase().includes(q));
  }).sort((a,b)=>UI.rf==='pop'? popCount(b)-popCount(a) : (isFav(b)?1:0)-(isFav(a)?1:0) || (V(a).title||'').localeCompare(V(b).title||''));
  if (!list.length) return html+`<div class="empty"><div class="e">🔍</div><p>No recipes match.</p></div>`;
  const popSet=new Set(popRank());
  html+=`<div class="grid">`+list.map(r=>`<button class="rcard" data-a="openRecipe" data-id="${esc(r.id)}">
      <div class="img" style="${artStyle(r.photo,r.id)}">${r.photo?'':recipeEmoji(r)}${isFav(r)?'<span class="fav">★</span>':''}${statusBadge(r)}${popSet.has(r.id)?`<span class="pbadge" data-notr>🔥 ${LANG==='pt'?'Popular':'Popular'}</span>`:''}</div>
      <div class="body"><b data-notr>${esc(V(r).title)}</b>${RATING[r.id]? `<small class="rt">${starsHTML(RATING[r.id].avg,12)} ${RATING[r.id].avg.toFixed(1)} (${RATING[r.id].n})</small>`:''}${popCount(r)>=2? `<small class="pop">👥 ${popCount(r)} ${tr('people made it')}</small>`:''}<small>${mealTypes(r).map(typeLabel).join(' · ')} · ${r.time? esc(r.time)+' min':(r.servings||'?')+' serv.'}</small>${r.macros?`<small style="display:block;color:var(--green2);font-weight:700">${macroLine(r.macros)}</small>`:''}</div></button>`).join('')+`</div>`;
  return html;
}

function statusBadge(r){
  if (!isMine(r) || ME.isAdmin) return '';
  const b={private:['🔒',tr('Only you')], pending:['⏳',tr('Waiting for approval')], rejected:['❌',tr('Not approved')]}[r.status||'private'];
  return b? `<span class="sbadge" title="${esc(b[1])}">${b[0]}</span>` : '';
}
function popNote(r){
  const n=popCount(r); if (n<1) return '';
  return `<p class="sub">${isPopular(r)? `<span class="pbadge" style="position:static;margin-right:6px">🔥 ${tr('Popular recipe')}</span>`:''}👥 ${n===1? tr('1 person has made it') : `${tr('Made by')} ${n} ${tr('people')}`}</p>`;
}
function statusNote(r){
  if (!isMine(r)) return (r.owner && NAMES[r.owner]? `<p class="sub row" style="gap:8px;align-items:center">${avatarHTML(r.owner,24)} <span>${tr('Added by')} <b data-notr>${esc(NAMES[r.owner])}</b>${placeOf(r.owner)? ` · <span data-notr>${esc(placeOf(r.owner))}</span>`:''}</span></p>` : '')+popNote(r);
  if (ME.isAdmin) return `<p class="sub">🌍 ${tr('Visible to everyone')}</p>`+popNote(r);
  const st=r.status||'private';
  if (st==='public') return `<p class="sub">🌍 ${tr('Visible to everyone. If you change it, it goes back for approval.')}</p>`+popNote(r);
  if (st==='pending') return `<p class="sub">⏳ ${tr('Waiting for the admin to approve it. Only you can see it for now.')}</p>`;
  const msg = st==='rejected'? '❌ '+tr('Not approved. Fix it and send it again.')+(r.reviewNote? `<br><b>${tr('Reason')}:</b> <span data-notr>${esc(r.reviewNote)}</span>`:'') : '🔒 '+tr('Only you can see this recipe.');
  return `<div class="macro-box" style="margin-top:8px"><span>${msg}</span><button class="btn lime sm" data-a="submitRecipe" data-id="${esc(r.id)}">📤 ${tr('Share with everyone')}</button></div>`;
}
function viewBook(shared){
  if (!BOOK.ready && !BOOK.loading && !BOOK.err) loadBook();
  if (BOOK.err && !BOOK.ready) return `<div class="empty"><div class="e">📚</div><p>${esc(BOOK.err)}</p><button class="btn sm" data-a="bookRefresh">Try again</button></div>`;
  if (!BOOK.ready) return `<div class="empty"><p>Loading the shared book…</p></div>`;
  const refresh=`<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn ghost sm" data-a="bookRefresh">${BOOK.loading?'Refreshing…':'↻ Refresh'}</button></div>`;
  let html=refresh+`<p class="note">Recipes everyone using Prep has shared. Tap one to save a copy to your recipes. To add yours, open one of your recipes and tap <b>Share to book</b>.</p>`;
  if (!shared.length) return html+`<div class="empty"><div class="e">📚</div><h3>Nothing shared yet</h3><p>Be the first — open a recipe and tap “Share to book”.</p><button class="btn primary" data-a="rtab" data-v="mine">Go to my recipes</button></div>`;
  const owners=[...new Set(shared.map(r=>r.owner))];
  if (owners.length>1){
    html+=`<div class="tags"><button class="tag ${!UI.bookBy?'on':''}" data-a="bookBy" data-v="">Everyone</button>${owners.map(o=>`<button class="tag ${UI.bookBy===o?'on':''}" data-a="bookBy" data-v="${esc(o)}">${esc(o===ME.id?'Mine':nameOf(o))}</button>`).join('')}</div>`;
  }
  const q=UI.q.trim().toLowerCase();
  const list=shared.filter(r=>(!UI.bookBy || r.owner===UI.bookBy) && (!UI.mtype || mealTypes(r).includes(UI.mtype)) && (!q || (r.title||'').toLowerCase().includes(q) || (r.tags||[]).some(t=>String(t).includes(q)) || (r.ingredients||[]).some(i=>String(i).toLowerCase().includes(q))))
    .sort((a,b)=>(b.sharedAt||0)-(a.sharedAt||0));
  if (!list.length) return html+`<div class="empty"><div class="e">🔍</div><p>No shared recipes match.</p></div>`;
  html+=`<div class="grid">`+list.map(r=>{
    const saved = r.owner!==ME.id && savedFromBook(r.owner,r.rid);
    return `<button class="rcard" data-a="openShared" data-o="${esc(r.owner)}" data-id="${esc(r.rid)}">
      ${(()=>{const ph=photoOf(r,r.owner,r.rid); return `<div class="img" style="${artStyle(ph,r.rid)}">${ph?'':recipeEmoji(r)}${saved?'<span class="fav">✓</span>':''}</div>`;})()}
      <div class="body"><b data-notr>${esc(V(r, r.rid).title)}</b><small>by ${esc(nameOf(r.owner))}${r.time? ' · '+esc(r.time)+' min':''}</small>${r.macros && +r.macros.cal? `<small style="display:block;color:var(--green2);font-weight:700">${macroLine({cal:+r.macros.cal,p:+r.macros.p||0})}</small>`:''}</div></button>`;
  }).join('')+`</div>`;
  return html;
}

function viewGrocery(){
  const {meals, list}=buildGrocery(UI.week);
  const checked=S.grocery.checked[UI.week]||{};
  const extras=S.grocery.extras[UI.week]||[];
  let html=header('Groceries')+weekNav();
  if (!meals.length && !extras.length){
    return html+`<div class="empty"><div class="e">🛒</div><h3>Nothing planned this week</h3><p>Plan some meals and your list writes itself.</p><button class="btn primary" data-a="tab" data-t="plan">Go to plan</button></div>`+addRow();
  }
  const main_=list.filter(i=>!i.staple && !i.home), staples=list.filter(i=>i.staple && !i.home), athome=list.filter(i=>i.home);
  const total=main_.length+extras.length;
  const done=main_.filter(i=>checked[i.key]).length+extras.filter(x=>checked['x:'+x.id]).length;
  html+=`<details class="meals-cooking"><summary><span>Cooking ${meals.length} meal${meals.length===1?'':'s'}</span><span style="color:var(--muted)">${done}/${total} in cart ▾</span></summary>
    <ul data-notr>${meals.map(m=>`<li>${tr(DAYS[m.di])} · ${esc(V(m.r).title)} (${m.e.servings} ${tr('serv.')})</li>`).join('')}</ul></details>`;
  html+=`<div class="row wrap mt"><button class="btn sm" data-a="copyList">📋 Copy list</button>
    ${isIOS()? `<button class="btn sm" data-a="remList">✅ ${tr('Reminders')}</button><button class="btn ghost sm" data-a="help" data-v="compras" aria-label="${esc(L2('Como configurar os Lembretes','How to set up Reminders'))}">❓</button>`:''}<button class="btn sm" data-a="printList">🖨️ ${tr('Print')}</button>
    <button class="btn sm ${UI.hideChecked?'primary':''}" data-a="hideChecked">${UI.hideChecked?'Show':'Hide'} checked</button>
    ${done? '<button class="btn ghost sm" data-a="uncheckAll">Uncheck all</button>':''}
    ${done? `<button class="btn sm" data-a="toHome">🏠 ${tr('Put ticked items at home')}</button>`:''}</div>`;
  const row=(key,emoji,name,sub,qty)=>{
    const on=!!checked[key]; if (on && UI.hideChecked) return '';
    return `<div class="gi ${on?'done':''}" data-a="check" data-k="${esc(key)}"><div class="box">${on?'✓':''}</div><div class="em">${emoji}</div>
      <div class="nm" data-notr><span>${esc(name)}</span>${sub?`<small>${esc(sub)}</small>`:''}</div><div class="q">${esc(qty)}</div></div>`;
  };
  for (const [aisle] of AISLES){
    let items=main_.filter(i=>i.aisle===aisle).sort((a,b)=>(checked[a.key]?1:0)-(checked[b.key]?1:0) || a.name.localeCompare(b.name));
    const rows=items.map(i=>row(i.key,i.emoji,i.name,i.from.length>1? `${i.from.length} recipes` : i.from[0], i.qty)).join('');
    if (!rows) continue;
    html+=`<div class="aisle"><div class="aisle-h"><span>${aisle.toUpperCase()}</span><span>${items.length}</span></div><div class="list">${rows}</div></div>`;
  }
  if (extras.length){
    const rows=extras.map(x=>row('x:'+x.id,'📝',x.text,'',' ')).join('');
    if (rows) html+=`<div class="aisle"><div class="aisle-h"><span>EXTRAS</span><span>${extras.length}</span></div><div class="list">${rows}</div></div>`;
  }
  if (athome.length){
    html+=`<details class="aisle"><summary class="aisle-h" style="cursor:pointer;list-style:none"><span>🏠 ${tr('ALREADY AT HOME')} ▾</span><span>${athome.length}</span></summary>
      <p class="note" style="margin:4px 0 6px">${tr('You listed these in At home. Check you have enough.')}</p>
      <div class="list">${athome.map(i=>row(i.key,i.emoji,i.name,'',i.qty)).join('')}</div></details>`;
  }
  if (staples.length){
    html+=`<details class="aisle"><summary class="aisle-h" style="cursor:pointer;list-style:none"><span>PROBABLY ALREADY HAVE ▾</span><span>${staples.length}</span></summary>
      <div class="list">${staples.map(i=>row(i.key,i.emoji,i.name,'',i.qty)).join('')}</div></details>`;
  }
  return html+addRow();
}
function addRow(){
  return `<form class="addrow" data-f="addExtra"><input id="extra" class="search" placeholder="Add something else (e.g. paper towels)" autocomplete="off"><button class="btn primary" type="submit">Add</button></form>`;
}

/* ============ Sheets ============ */
const sheet=$('#sheet'), sheetBody=$('#sheetBody'), scrim=$('#scrim');
let SHEET_HIST=false, BACK_PENDING=false, PUSH_AFTER=false, SCROLL_Y=0;
function pushSheetState(){ try{ history.pushState({prepSheet:1}, ''); SHEET_HIST=true; }catch(e){} }
function lockPage(on){
  const b=document.body;
  if (on && !b.classList.contains('sheet-open')){ SCROLL_Y=window.scrollY; b.style.top=(-SCROLL_Y)+'px'; b.classList.add('sheet-open'); }
  else if (!on && b.classList.contains('sheet-open')){ b.classList.remove('sheet-open'); b.style.top=''; window.scrollTo(0, SCROLL_Y); }
}
function openSheet(html, ctx){
  UI.sheet=ctx||{}; sheetBody.innerHTML=html; sheet.scrollTop=0; sheet.style.transform=''; sheet.classList.add('on'); scrim.classList.add('on'); lockPage(true);
  // the phone's Back button / back swipe closes the sheet instead of leaving the page
  if (!SHEET_HIST){ if (BACK_PENDING) PUSH_AFTER=true; else pushSheetState(); }
}
function closeSheet(fromHistory){
  sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.style.transform=''; UI.sheet=null; lockPage(false);
  if (SHEET_HIST && !fromHistory){ SHEET_HIST=false; BACK_PENDING=true; try{ history.back(); }catch(e){ BACK_PENDING=false; } }
  SHEET_HIST=false; PUSH_AFTER=false;
  render(); if (UI.newsPending){ UI.newsPending=false; setTimeout(()=>{ if (!UI.sheet) maybeNews(); }, 350); }
}
window.addEventListener('popstate', ()=>{
  if (BACK_PENDING){ BACK_PENDING=false; if (PUSH_AFTER && UI.sheet){ PUSH_AFTER=false; pushSheetState(); } return; }  // our own history.back()
  if (UI.sheet){ SHEET_HIST=false; closeSheet(true); }
});
// Swipe the sheet down to close it (from the handle, or anywhere once it's scrolled to the top)
(()=>{
  let y0=null, x0=0, dy=0, fromTop=false;
  sheet.addEventListener('touchstart', e=>{ if (e.touches.length!==1) return; const t=e.target; if (t.closest('input,textarea,select,.mgrid')) { y0=null; return; }
    fromTop = sheet.scrollTop<=0 || !!t.closest('.grab,.sheet-x'); y0=e.touches[0].clientY; x0=e.touches[0].clientX; dy=0; }, {passive:true});
  sheet.addEventListener('touchmove', e=>{ if (y0==null || !fromTop) return; dy=e.touches[0].clientY-y0; const dx=Math.abs(e.touches[0].clientX-x0);
    if (dy>0 && dy>dx && sheet.scrollTop<=0){ sheet.style.transition='none'; sheet.style.transform=`translateY(${dy}px)`; if (e.cancelable) e.preventDefault(); } }, {passive:false});
  sheet.addEventListener('touchend', ()=>{ if (y0==null) return; sheet.style.transition='';
    if (fromTop && dy>110) closeSheet(); else sheet.style.transform=''; y0=null; dy=0; });
})();

function stepper(name, val){ return `<span class="stepper"><button type="button" data-a="step" data-n="${name}" data-d="-1">−</button><b id="st-${name}">${val}</b><button type="button" data-a="step" data-n="${name}" data-d="1">＋</button></span>`; }

function sheetRecipe(id, servingsOverride, keepScroll){
  const r0=S.recipes[id]; if (!r0) return closeSheet();
  const r=V(r0); const scroll=sheet.scrollTop;
  const sv=servingsOverride || r.servings || 1;
  const factor=sv/(r.servings||1);
  const ings=(r.ingredients||[]).map(line=>{
    const p=parseIng(line);
    if (p.amt==null || factor===1) return `<li><b>${p.amt!=null? esc(fmtAmount(p.amt,p.unit)):''}</b><span>${esc(stripQty(line,p))}</span></li>`;
    return `<li><b>${esc(fmtAmount(p.amt*factor,p.unit))}</b><span>${esc(stripQty(line,p))}</span></li>`;
  }).join('');
  const steps=(r.steps||[]).map((s,i)=>`<li data-a="stepDone">${esc(s)}</li>`).join('');
  const langNote = r._trError? `<p class="sub" style="color:var(--warn)">${esc(r._trError)} <a href="#" data-a="retryTr" data-id="${esc(id)}">${LANG==='pt'?'Tentar outra vez':'Try again'}</a></p>`
    : r._translating? `<p class="sub">${LANG==='pt'?'A traduzir…':'Translating…'}</p>`
    : r._translated? `<p class="sub"><a href="#" data-a="showOrig" data-id="${esc(id)}">${LANG==='pt'?'Ver original':'Show original'}</a></p>`
    : SHOW_ORIGINAL[id]? `<p class="sub"><a href="#" data-a="showOrig" data-id="${esc(id)}">${LANG==='pt'?'Ver tradução':'Show translation'}</a></p>` : '';
  openSheet(`${r.photo? `<div class="photo-hero" style="${artStyle(r.photo,r.id)}"></div>`:''}<div class="hero">${r.photo?'':`<div class="thumb" style="background:${tint(r.id)}">${recipeEmoji(r)}</div>`}
      <div><h2 style="margin:0" data-notr>${esc(r.title)}</h2><div class="meta">${mealTypes(r).map(typeLabel).join(' · ')}${r.time? ' · '+esc(r.time)+' min':''}${(r.tags||[]).length? ' · '+(r.tags||[]).map(esc).join(' · '):''}</div>${langNote}</div></div>
    <div class="row wrap"><button class="btn primary sm" data-a="planRecipe" data-id="${esc(r.id)}">🗓️ Add to plan</button>
      ${(r.steps||[]).length? `<button class="btn lime sm" data-a="cook" data-id="${esc(r.id)}">👩‍🍳 ${tr('Cook mode')}</button>`:''}
      <button class="btn sm" data-a="fav" data-id="${esc(r.id)}">${isFav(r0)?'★ Favorite':'☆ Favorite'}</button>
      ${canWrite(r0)? `<button class="btn sm" data-a="editRecipe" data-id="${esc(r.id)}">✏️ Edit</button>`:''}
      <button class="btn sm" data-a="copyRecipe" data-id="${esc(r.id)}">📋 Copy</button></div>
    ${statusNote(r0)}
    <div id="macroZone">${macroBlock(r0)}</div>
    <div class="row mt" style="justify-content:space-between"><h3>Ingredients</h3>
      <span class="stepper"><button data-a="scale" data-id="${esc(r.id)}" data-v="${sv-1}">−</button><b>${sv}</b><button data-a="scale" data-id="${esc(r.id)}" data-v="${sv+1}">＋</button></span></div>
    <ul class="ing" data-notr>${ings||`<li>${tr('No ingredients yet.')}</li>`}</ul>
    ${steps? `<h3 class="mt">Steps</h3><ol class="steps" data-notr>${steps}</ol><p class="sub">Tap a step to mark it done.</p>`:''}
    ${r.notes? `<h3 class="mt">Notes</h3><p style="white-space:pre-wrap" data-notr>${esc(r.notes)}</p>`:''}
    ${r.source? `<p class="mt"><a href="${esc(safeUrl(r.source))}" target="_blank" rel="noopener">Original source ↗</a></p>`:''}
    ${r0.status==='public'? `<div id="rateZone" class="mt">${rateZone(id)}</div>`:''}
    ${r0.status==='public' || isMine(r0)? `<div id="photoZone" class="mt">${photoZone(id)}</div>`:''}
    ${canWrite(r0)? `<div class="mt" id="delZone"><button class="btn danger sm" data-a="askDelete" data-id="${esc(r.id)}">Delete recipe</button></div>`:''}`, {kind:'recipe', id, sv:servingsOverride});
  if (keepScroll) sheet.scrollTop=scroll;
  if ((r0.status==='public' || isMine(r0)) && !PHOTOS[id]) loadPhotos(id);
  if (r0.status==='public' && RATINGS[id]===undefined) loadRatings(id);
}
/* ---- Photos from the community ---- */
async function loadPhotos(rid){
  try{ const d=await api.listPhotos(rid); PHOTOS[rid]=d.photos||[]; Object.assign(NAMES, d.names||{}); }
  catch(e){ PHOTOS[rid]=PHOTOS[rid]||[]; }
  const z=$('#photoZone'); if (z && UI.sheet && UI.sheet.id===rid) z.innerHTML=photoZone(rid);
}
function photoZone(rid){
  const r=S.recipes[rid]; const list=PHOTOS[rid];
  const add=`<label class="btn sm filebtn">📷 ${tr('Add your photo')}<input type="file" accept="image/*" data-cphoto="${esc(rid)}"></label>`;
  let h=`<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">📷 ${tr('Photos from others')}</h3>${add}</div>`;
  if (!list) return h+`<p class="note">${tr('Loading…')}</p>`;
  const shown=list.filter(p=>p.status==='approved' || p.user_id===ME.id || (ME.isAdmin && p.status==='pending'));
  if (!shown.length) return h+`<p class="note">${tr('No photos yet. Made it? Add yours — it shows up once the admin approves it.')}</p>`;
  h+=`<div class="cgrid">${shown.map(p=>`<div class="cph"><a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener" style="background-image:url('${esc(p.url)}')"></a>
      <small data-notr>${avatarHTML(p.user_id,16)} ${esc(p.user_id===ME.id? tr('You') : (NAMES[p.user_id]||tr('A friend')))}${p.status==='pending'? ' · ⏳' : p.status==='rejected'? ' · ❌':''}</small>${p.status==='rejected' && p.user_id===ME.id? `<small style="color:var(--warn)" data-notr>${esc(p.review_note||tr('Not approved'))}</small>`:''}
      <div class="row" style="gap:4px;justify-content:center">${ME.isAdmin && p.status==='pending'? `<button class="mini" data-a="phApprove" data-id="${esc(p.id)}" data-r="${esc(rid)}" title="Approve">✅</button><button class="mini" data-a="rejOpen" data-k="photo" data-id="${esc(p.id)}" data-r="${esc(rid)}" title="Reject">❌</button>`:''}
      ${canWrite(r) && p.status==='approved' && r.photo!==p.url? `<button class="mini" data-a="phMain" data-id="${esc(p.id)}" data-r="${esc(rid)}" title="${esc(tr('Use as main photo'))}">⭐</button>`:''}
      ${ME.isAdmin || p.user_id===ME.id? `<button class="mini" data-a="phDel" data-id="${esc(p.id)}" data-r="${esc(rid)}" title="Remove">🗑</button>`:''}</div></div>`).join('')}</div>`;
  return h;
}
async function addCommunityPhoto(rid, file){
  const z=$('#photoZone'); if (z) z.insertAdjacentHTML('beforeend', `<p class="note" id="phUp"><span class="spin dark"></span> ${tr('Uploading…')}</p>`);
  try{
    const sh=await shrinkImage(file, 1400, 0.82); if (!sh.blob) throw new Error('bad image');
    const url=await api.uploadPhoto(ME.id, sh.blob);
    await api.addPhoto(rid, url);
    const r=S.recipes[rid]; notifyAdmin('photo', r? V(r).title : '');
    toast(ME.isAdmin? tr('Photo added') : tr('Photo sent — it shows up for everyone once it’s approved'));
  }catch(e){ toast(tr('Couldn’t add the photo — try again.')); }
  delete PHOTOS[rid]; await loadPhotos(rid); if (ME.isAdmin) refreshReview();
}

/* ---- Invites ---- */
let INV=null;
async function sheetInvites(){
  openSheet(`<h2>🎟️ ${tr('Invite friends')}</h2><p class="note">${tr('Loading…')}</p>`, {kind:'invites'});
  try{ INV=await api.myInvites(); }catch(e){ INV={invites:[], used:0, limit:2, requests:[], err:true}; }
  renderInvites();
}
function renderInvites(){
  if (!UI.sheet || UI.sheet.kind!=='invites') return;
  const I=INV||{invites:[],used:0,limit:2,requests:[]}; const left=ME.isAdmin? Infinity : Math.max(0, I.limit-I.used);
  const pendingMore=(I.requests||[]).some(r=>r.status==='pending');
  let h=`<h2>🎟️ ${tr('Invite friends')}</h2>
    <p class="sub">${ME.isAdmin? tr('As the admin you can invite as many people as you like.') : `${tr('Prep is invite-only for now. You’ve used')} <b>${I.used}</b> ${tr('of')} <b>${I.limit}</b> ${tr('invites')}.`}</p>`;
  if (I.err) h+=`<p class="note" style="color:var(--warn)">${tr('Invites aren’t set up yet — the admin needs to run the update.')}</p>`;
  if (left>0) h+=`<form data-f="invite" class="row mt" style="gap:8px"><input class="search" style="flex:1" name="email" type="email" required placeholder="${esc(tr('Friend’s email'))}" autocomplete="off"><button class="btn primary" type="submit">${tr('Invite')}</button></form>
    <p class="note">${tr('They get an email with a link to join. They can sign in with that link and set a password afterwards.')}</p>`;
  else h+=`<div class="macro-box mt"><span>${pendingMore? '⏳ '+tr('Your request for more invites is with the admin.') : tr('You’ve used all your invites.')}</span>${pendingMore?'':`<button class="btn lime sm" data-a="askMoreOpen">${tr('Ask for more')}</button>`}</div>`;
  if ((I.invites||[]).length) h+=`<h3 class="mt">${tr('Your invites')}</h3><div class="list">${I.invites.map(x=>`<div class="gi" style="cursor:default"><div class="em">${x.joined?'✅':'⏳'}</div><div class="nm"><span data-notr>${esc(x.email)}</span><small>${x.joined? tr('Joined') : tr('Hasn’t joined yet')}</small></div>${x.joined?'':`<button class="btn ghost sm" data-a="reInvite" data-e="${esc(x.email)}">${tr('Send again')}</button>`}</div>`).join('')}</div>`;
  if (left>0 && !ME.isAdmin && !pendingMore) h+=`<div class="row mt" style="justify-content:center"><button class="btn ghost sm" data-a="askMoreOpen">${tr('Ask the admin for more invites')}</button></div>`;
  h+=`<div id="askMoreZone"></div>`;
  openSheet(h, {kind:'invites'});
}
function inviteError(e){
  const m=String(e && e.message || e || '');
  if (/limit/.test(m)) return tr('You’ve used all your invites.');
  if (/already/.test(m)) return tr('That person already has an account or was already invited.');
  if (/bad email/.test(m)) return tr('Check the email address.');
  if (/SERVICE_ROLE/.test(m)) return tr('Invites need the latest AI function in Supabase.');
  return tr('Couldn’t send the invite — try again.');
}

/* ---- Contact us ---- */
const FB_KINDS=[['question','Question','❓'],['suggestion','Suggestion','💡'],['bug','Bug','🐞'],['improvement','Improvement','✨'],['other','Something else','💬']];
const FB_STATUS={new:['🆕','Received'], in_progress:['🔧','Being looked at'], done:['✅','Resolved']};
function fbKind(k){ const x=FB_KINDS.find(a=>a[0]===k)||FB_KINDS[4]; return x[2]+' '+tr(x[1]); }
async function sheetContact(prefill){
  UI.fb=UI.fb||{kind:'question'}; UI.fbShot=null;
  const k=UI.fb.kind;
  openSheet(`<h2>💬 ${tr('Contact us')}</h2>
    <p class="sub">${tr('A question, an idea, something that doesn’t work? Tell us — the admin reads every message and answers here.')}</p>
    <form data-f="sendFb">
    <label class="lb">${tr('What is it about?')}</label>
    <div class="tags" style="flex-wrap:wrap">${FB_KINDS.map(([v,l,e])=>`<button type="button" class="tag ${v===k?'on':''}" data-a="fbKind" data-v="${v}">${e} ${tr(l)}</button>`).join('')}</div>
    <label class="lb">${tr('Your message')}</label>
    <textarea class="field" name="message" required maxlength="2000" rows="5" placeholder="${esc(tr(k==='bug'? 'What happened, and what were you doing just before?' : 'Write your message here'))}">${esc(prefill||'')}</textarea>
    <div class="row mt" style="gap:10px;align-items:center"><label class="btn sm filebtn">📎 <span id="fbShotTxt">${tr('Add a screenshot (optional)')}</span><input type="file" accept="image/*" data-fbshot="1"></label><button type="button" class="btn ghost sm hide" id="fbShotRm" data-a="fbShotRm">${tr('Remove')}</button></div>
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Send')}</button></div></form>
    <h3 class="mt">${tr('Your messages')}</h3><div id="myFb"><p class="note">${tr('Loading…')}</p></div>`, {kind:'contact'});
  try{ const rows=await api.myFeedback(); try{ localStorage.setItem('prep.fbseen.'+ME.id, String(Date.now())); }catch(e){} const z=$('#myFb'); if (!z) return;
    z.innerHTML = rows.length? `<div class="list">${rows.map(f=>`<div class="gi" style="cursor:default;align-items:flex-start;flex-direction:column;gap:6px">
      <div class="row" style="justify-content:space-between;width:100%"><b style="font-size:14px">${fbKind(f.kind)}</b><small class="meta">${FB_STATUS[f.status][0]} ${tr(FB_STATUS[f.status][1])} · ${esc(fmtDate(f.created_at))}</small></div>
      <div data-notr style="white-space:pre-wrap;font-size:14px">${esc(f.message)}</div>
      ${f.reply? `<div style="background:#E5F4E4;border-radius:12px;padding:10px 12px;font-size:14px;width:100%;box-sizing:border-box"><b>${tr('Reply from the admin')}:</b> <span data-notr style="white-space:pre-wrap">${esc(f.reply)}</span></div>`:''}</div>`).join('')}</div>`
      : `<p class="note">${tr('You haven’t sent any messages yet.')}</p>`;
  }catch(e){ const z=$('#myFb'); if (z) z.innerHTML=`<p class="note">${tr('Contact isn’t set up yet — the admin needs to run the update.')}</p>`; }
}
let INBOX=null;
async function sheetInbox(){
  openSheet(`<h2>📥 ${tr('Messages')}</h2><p class="note">${tr('Loading…')}</p>`, {kind:'inbox'});
  try{ INBOX=await api.adminFeedback(); Object.assign(NAMES, INBOX.names||{}); }catch(e){ openSheet(`<h2>📥 ${tr('Messages')}</h2><p class="note" style="color:var(--warn)">${tr('Couldn’t load — run the contact update in Supabase first.')}</p>`, {kind:'inbox'}); return; }
  if (!USERS) api.adminUsers().then(u=>{ USERS=u; if (UI.sheet && UI.sheet.kind==='inbox') renderInbox(); }).catch(()=>{});
  renderInbox();
}
function renderInbox(){
  const f=UI.inboxF||'open'; const rows=(INBOX&&INBOX.rows||[]).filter(r=> f==='all' || (f==='open'? r.status!=='done' : r.status===f));
  const cnt=s=> (INBOX.rows||[]).filter(r=>s==='open'? r.status!=='done' : s==='all'? true : r.status===s).length;
  const emailOf=uid=>((USERS||[]).find(u=>u.id===uid)||{}).email||'';
  let h=`<h2>📥 ${tr('Messages')}</h2>
    <div class="tags">${[['open','Open'],['new','New'],['in_progress','Being looked at'],['done','Resolved'],['all','All']].map(([v,l])=>`<button class="tag ${f===v?'on':''}" data-a="inboxF" data-v="${v}">${tr(l)} · ${cnt(v)}</button>`).join('')}</div>`;
  h+= rows.length? `<div class="list mt">${rows.map(r=>{ const em=emailOf(r.user_id); const c=r.context||{}; return `<div class="gi" style="cursor:default;align-items:flex-start;flex-direction:column;gap:8px">
      <div class="row" style="gap:10px;width:100%;align-items:center">${avatarHTML(r.user_id,32)}<div class="nm"><span data-notr>${esc(NAMES[r.user_id]||em||'?')}</span><small>${fbKind(r.kind)} · ${esc(fmtDate(r.created_at))}</small></div><span class="pill">${FB_STATUS[r.status][0]} ${tr(FB_STATUS[r.status][1])}</span></div>
      <div data-notr style="white-space:pre-wrap;font-size:15px">${esc(r.message)}</div>
      ${r.screenshot? `<a href="${esc(safeUrl(r.screenshot))}" target="_blank" rel="noopener"><img src="${esc(r.screenshot)}" alt="Screenshot" style="max-width:100%;max-height:220px;border-radius:12px;border:1px solid var(--line)"></a>`:''}
      ${c.ua? `<small class="meta" data-notr>${esc([c.device, c.lang, c.tab].filter(Boolean).join(' · '))}</small>`:''}
      <textarea class="field" id="rep-${esc(r.id)}" maxlength="1000" rows="2" placeholder="${esc(tr('Reply (the person sees it in Contact us)'))}">${esc(r.reply||'')}</textarea>
      <div class="row wrap" style="gap:6px">
        <button class="btn primary sm" data-a="fbSave" data-id="${esc(r.id)}" data-s="done">✅ ${tr('Reply & resolve')}</button>
        <button class="btn sm" data-a="fbSave" data-id="${esc(r.id)}" data-s="in_progress">🔧 ${tr('Being looked at')}</button>
        ${em? `<a class="btn ghost sm" href="mailto:${esc(em)}?subject=${encodeURIComponent('Prep — '+tr('your message'))}">✉️ Email</a>`:''}
      </div></div>`; }).join('')}</div>` : `<p class="note mt">${tr('Nothing here.')}</p>`;
  openSheet(h, {kind:'inbox'});
}

/* ---- Password ---- */
function sheetPassword(recovery){
  openSheet(`<h2>🔑 ${recovery? tr('Choose a new password') : tr('Password')}</h2>
    <p class="sub">${tr('With a password you can sign in without waiting for an email code.')}</p>
    <form data-f="setPw"><input class="field mt" name="pw" type="password" minlength="8" required autocomplete="new-password" placeholder="${esc(tr('New password (at least 8 characters)'))}">
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Save password')}</button></div></form>`, {kind:'password'});
}

/* ---- Admin: users ---- */
let USERS=null;
function ago(ts){
  if (!ts) return tr('never'); const d=(Date.now()-new Date(ts).getTime())/864e5;
  if (d<1/24) return tr('just now'); if (d<1) return Math.round(d*24)+' h'; if (d<60) return Math.round(d)+' '+tr('days'); return Math.round(d/30)+' '+tr('months');
}
function fmtDate(ts){ if (!ts) return '—'; const d=new Date(ts); return d.toLocaleDateString(LANG==='pt'?'pt-PT':'en-US',{day:'numeric',month:'short',year:'numeric'}); }
async function sheetUsers(){
  openSheet(`<h2>👥 ${tr('Users')}</h2><p class="note">${tr('Loading…')}</p>`, {kind:'users'});
  try{ USERS=await api.adminUsers(); }catch(e){ openSheet(`<h2>👥 ${tr('Users')}</h2><p class="note" style="color:var(--warn)">${tr('Couldn’t load — run the users update in Supabase first.')}</p>`, {kind:'users'}); return; }
  USERS.forEach(u=>{ if (u.name) NAMES[u.id]=u.name; PROFILES[u.id]=Object.assign(PROFILES[u.id]||{}, {id:u.id, name:u.name, country:u.country, city:u.city, avatar:u.avatar}); });
  const now=Date.now(), within=(ts,d)=>ts && now-new Date(ts).getTime()<d*864e5;
  const U=USERS, a7=U.filter(u=>within(u.last_active,7)).length, a30=U.filter(u=>within(u.last_active,30)).length, n30=U.filter(u=>within(u.created_at,30)).length;
  const never=U.filter(u=>!u.last_sign_in_at).length;
  const byC={}; U.forEach(u=>{ const k=u.country||tr('Not filled in'); byC[k]=(byC[k]||0)+1; });
  const byCity={}; U.forEach(u=>{ if (u.city) { const k=u.city+(u.country? ', '+u.country:''); byCity[k]=(byCity[k]||0)+1; } });
  const tile=(n,l)=>`<div class="mt-tile"><b>${n}</b><span>${l}</span></div>`;
  let h=`<h2>👥 ${tr('Users')}</h2>
    <div class="tiles">${tile(U.length, tr('people'))}${tile(a7, tr('active in 7 days'))}${tile(a30, tr('active in 30 days'))}${tile(n30, tr('new in 30 days'))}</div>
    ${never? `<p class="note">⏳ ${never} ${tr(never===1?'invited person hasn’t signed in yet':'invited people haven’t signed in yet')}</p>`:''}
    <h3 class="mt">🌍 ${tr('Where they are')}</h3>
    <div class="tags" style="flex-wrap:wrap" data-notr>${Object.entries(byC).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span class="tag">${esc(k)} · ${n}</span>`).join('')}</div>
    ${Object.keys(byCity).length? `<div class="tags" style="flex-wrap:wrap;padding-top:0" data-notr>${Object.entries(byCity).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,n])=>`<span class="tag" style="font-size:12px">📍 ${esc(k)} · ${n}</span>`).join('')}</div>`:''}
    <h3 class="mt">${tr('Everyone')}</h3>
    <div class="list">${U.map(u=>`<div class="gi" data-a="userOpen" data-id="${esc(u.id)}">${avatarHTML(u.id,38)}<div class="nm"><span data-notr>${esc(u.name||u.email)}${u.is_admin?' 🛡️':''}</span><small data-notr>${esc([u.city,u.country].filter(Boolean).join(', ')||u.email)}</small></div>
      <div class="q" style="text-align:right;font-size:12px;color:var(--muted)">${u.last_sign_in_at? tr('active')+'<br>'+ago(u.last_active) : '⏳ '+tr('invited')}</div></div>`).join('')}</div>`;
  openSheet(h, {kind:'users'});
}
function sheetUser(id){
  const u=(USERS||[]).find(x=>x.id===id); if (!u) return sheetUsers();
  const row=(l,v)=>`<div class="gi" style="cursor:default"><div class="nm"><small>${l}</small><span data-notr>${v}</span></div></div>`;
  openSheet(`<p class="sub"><a href="#" data-a="users">‹ ${tr('Users')}</a></p>
    <div class="row mt" style="gap:12px;align-items:center">${avatarHTML(u.id,64)}<div><h2 style="margin:0" data-notr>${esc(u.name||'—')}${u.is_admin?' 🛡️':''}</h2><div class="meta" data-notr>${esc([u.city,u.country].filter(Boolean).join(', ')||tr('No location yet'))}</div></div></div>
    <div class="list mt">
      ${row('Email', `<a href="mailto:${esc(u.email)}">${esc(u.email)}</a>`)}
      ${row(tr('Phone'), u.phone? `<a href="tel:${esc(u.phone.replace(/[^+\d]/g,''))}">${esc(u.phone)}</a>` : '—')}
      ${row(tr('Joined on'), esc(fmtDate(u.created_at)))}
      ${row(tr('Last sign in'), u.last_sign_in_at? esc(fmtDate(u.last_sign_in_at))+' · '+ago(u.last_sign_in_at) : tr('Hasn’t signed in yet'))}
      ${row(tr('Last activity'), u.last_active? ago(u.last_active) : '—')}
      ${row(tr('Recipes added'), `${u.recipes} · ${u.public_recipes} ${tr('public')}`)}
      ${row(tr('Different recipes planned'), String(u.planned))}
      ${row(tr('Invited by'), esc(u.invited_by||'—'))}
      ${row(tr('Invites'), `${u.invites_used} ${tr('of')} ${u.is_admin? '∞' : u.invite_limit}`)}
    </div>
    ${u.is_admin? '' : `<div class="row mt" style="gap:8px"><button class="btn sm" data-a="giveInv" data-id="${esc(u.id)}" data-n="1">＋1 ${tr('invite')}</button><button class="btn sm" data-a="giveInv" data-id="${esc(u.id)}" data-n="2">＋2 ${tr('invites')}</button></div>`}`, {kind:'user', id});
}

/* ---- Admin: approvals ---- */
function reviewCount(){ return (REVIEW.recipes||[]).length + (REVIEW.photos||[]).length + (REVIEW.access||[]).length + (REVIEW.more||[]).length; }
function sheetReview(){
  const R=REVIEW.recipes||[], P=REVIEW.photos||[];
  let h=`<h2>🛡️ ${tr('Approvals')}</h2><p class="sub">${tr('Recipes and photos other people sent. Only approved ones are visible to everyone.')}</p>`;
  h+=`<h3 class="mt">🍽️ ${tr('Recipes')} · ${R.length}</h3>`;
  h+= R.length? `<div class="list">${R.map(row=>{ const d=row.data||{}; return `<div class="gi" style="cursor:default">
      <div class="thumb" style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;flex:none;${artStyle(d.photo,row.id)}">${d.photo?'':recipeEmoji(d)}</div>
      <div class="nm"><span data-notr>${esc(d.title||'?')}</span><small>${avatarHTML(row.user_id,16)} ${tr('by')} <span data-notr>${esc(NAMES[row.user_id]||'?')}${placeOf(row.user_id)? ' · '+esc(placeOf(row.user_id)):''}</span> · ${(d.ingredients||[]).length} ${tr('ingredients')}</small></div>
      <button class="btn sm" data-a="revOpen" data-id="${esc(row.id)}">${tr('Review')}</button></div>`; }).join('')}</div>` : `<p class="note">${tr('Nothing waiting.')}</p>`;
  h+=`<h3 class="mt">📷 ${tr('Photos')} · ${P.length}</h3>`;
  h+= P.length? `<div class="cgrid">${P.map(p=>{ const r=S.recipes[p.recipe_id]; return `<div class="cph"><a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener" style="background-image:url('${esc(p.url)}')"></a>
      <small data-notr>${esc(r? V(r).title : '?')}<br>${esc(NAMES[p.user_id]||'?')}</small>
      <div class="row" style="gap:4px;justify-content:center"><button class="mini" data-a="phApprove" data-id="${esc(p.id)}" data-r="${esc(p.recipe_id)}" title="Approve">✅</button><button class="mini" data-a="rejOpen" data-k="photo" data-id="${esc(p.id)}" data-r="${esc(p.recipe_id)}" data-back="review" title="Reject">❌</button></div></div>`; }).join('')}</div>` : `<p class="note">${tr('Nothing waiting.')}</p>`;
  const AC=REVIEW.access||[], MO=REVIEW.more||[];
  h+=`<h3 class="mt">👋 ${tr('Asking to join')} · ${AC.length}</h3>`;
  h+= AC.length? `<div class="list">${AC.map(a=>`<div class="gi" style="cursor:default;align-items:flex-start"><div class="nm"><span data-notr>${esc(a.name)}</span><small data-notr>${esc(a.email)}</small>${a.message? `<small data-notr style="white-space:normal">“${esc(a.message)}”</small>`:''}</div>
      <div style="display:flex;flex-direction:column;gap:4px"><button class="btn primary sm" data-a="accYes" data-id="${esc(a.id)}">✅ ${tr('Invite')}</button><button class="btn ghost sm" data-a="accNo" data-id="${esc(a.id)}">${tr('Decline')}</button></div></div>`).join('')}</div>` : `<p class="note">${tr('Nothing waiting.')}</p>`;
  h+=`<h3 class="mt">🎟️ ${tr('Asking for more invites')} · ${MO.length}</h3>`;
  h+= MO.length? `<div class="list">${MO.map(m=>`<div class="gi" style="cursor:default;align-items:flex-start">${avatarHTML(m.user_id,32)}<div class="nm"><span data-notr>${esc(NAMES[m.user_id]||'?')}</span><small>+${m.extra} ${tr('invites')}</small>${m.reason? `<small data-notr style="white-space:normal">“${esc(m.reason)}”</small>`:''}</div>
      <div style="display:flex;flex-direction:column;gap:4px"><button class="btn primary sm" data-a="moreYes" data-id="${esc(m.id)}">✅ +${m.extra}</button><button class="btn ghost sm" data-a="moreNo" data-id="${esc(m.id)}">${tr('Decline')}</button></div></div>`).join('')}</div>` : `<p class="note">${tr('Nothing waiting.')}</p>`;
  h+=`<div class="row mt" style="justify-content:center;gap:8px"><button class="btn sm" data-a="users">👥 ${tr('Users')}</button><button class="btn ghost sm" data-a="revRefresh">↻ ${tr('Refresh')}</button></div>`;
  openSheet(h, {kind:'review'});
}
const REJECT_REASONS={
  recipe:['Receita não aceite por incoerências gerais.','Faltam quantidades ou ingredientes.','Os passos estão incompletos ou pouco claros.','Esta receita já existe no livro.','Falta uma foto do prato.'],
  photo:['Foto pouco visível.','A foto não corresponde à receita.','Foto com pouca qualidade ou desfocada.','Já há uma foto parecida.'],
};
function sheetReject(kind, id, rid, back){
  UI.rej={kind, id, rid, back};
  const what = kind==='photo'? (S.recipes[rid]? V(S.recipes[rid]).title : '') : (((REVIEW.recipes||[]).find(x=>x.id===id)||{}).data||{}).title||'';
  const ph = kind==='photo'? ((REVIEW.photos||[]).concat(PHOTOS[rid]||[])).find(x=>x.id===id) : null;
  openSheet(`<h2>❌ ${tr(kind==='photo'?'Reject photo':'Reject recipe')}</h2>
    <p class="sub" data-notr>${esc(what)}</p>
    ${ph? `<div class="cph" style="width:120px;margin-top:8px"><a style="background-image:url('${esc(ph.url)}')"></a></div>`:''}
    <label class="lb">${tr('Why? The person will see this message.')}</label>
    <div class="tags" style="flex-wrap:wrap" data-notr>${REJECT_REASONS[kind].map((t,i)=>`<button class="tag" data-a="rejPick" data-i="${i}">${esc(t)}</button>`).join('')}</div>
    <textarea class="field mt" id="rejNote" maxlength="300" placeholder="${esc(tr('Write a short message (optional)'))}"></textarea>
    <div class="row mt"><button class="btn danger block" data-a="rejGo">❌ ${tr('Reject')}</button></div>
    <div class="row mt" style="justify-content:center"><button class="btn ghost sm" data-a="rejBack">${tr('Cancel')}</button></div>`, {kind:'reject'});
}
function rejectDone(){ const b=UI.rej||{}; if (b.back==='review') sheetReview(); else if (b.kind==='photo' && b.rid && S.recipes[b.rid]){ delete PHOTOS[b.rid]; sheetRecipe(b.rid); } else sheetReview(); }
function sheetReviewRecipe(id){
  const row=(REVIEW.recipes||[]).find(x=>x.id===id); if (!row) return sheetReview();
  const r=row.data||{};
  const ings=(r.ingredients||[]).map(l=>`<li><span>${esc(String(l))}</span></li>`).join('');
  const steps=(r.steps||[]).map(x=>`<li>${esc(String(x))}</li>`).join('');
  openSheet(`${r.photo? `<div class="photo-hero" style="${artStyle(r.photo,id)}"></div>`:''}
    <p class="sub"><a href="#" data-a="review">‹ ${tr('Approvals')}</a></p>
    <h2 style="margin:4px 0" data-notr>${esc(r.title||'?')}</h2>
    <div class="meta">${tr('by')} <span data-notr>${esc(NAMES[row.user_id]||'?')}</span> · ${esc(r.servings||'?')} ${tr('servings')}${r.time? ' · '+esc(r.time)+' min':''} · ${mealTypes(r).map(typeLabel).join(' · ')}</div>
    <div class="row wrap mt"><button class="btn primary sm" data-a="revApprove" data-id="${esc(id)}">✅ ${tr('Approve')}</button>
      <button class="btn sm" data-a="revEdit" data-id="${esc(id)}">✏️ ${tr('Fix it first')}</button>
      <button class="btn danger sm" data-a="rejOpen" data-k="recipe" data-id="${esc(id)}" data-back="review">❌ ${tr('Reject')}</button></div>
    <h3 class="mt">Ingredients</h3><ul class="ing" data-notr>${ings||'<li>—</li>'}</ul>
    ${steps? `<h3 class="mt">Steps</h3><ol class="steps" data-notr>${steps}</ol>`:''}
    ${r.notes? `<h3 class="mt">Notes</h3><p style="white-space:pre-wrap" data-notr>${esc(r.notes)}</p>`:''}
    ${r.source? `<p class="mt"><a href="${esc(safeUrl(r.source))}" target="_blank" rel="noopener">Original source ↗</a></p>`:''}`, {kind:'reviewRecipe', id});
}
function sheetShared(owner, rid, keepScroll){
  const r0=bookList().find(x=>x.owner===owner && x.rid===rid); if (!r0) return;
  const r=V(r0, rid); const scroll=sheet.scrollTop;
  const mine = owner===ME.id;
  const saved = !mine && savedFromBook(owner, rid);
  const ings=(r.ingredients||[]).map(String).map(line=>{ const p=parseIng(line);
    return `<li><b>${p.amt!=null? esc(fmtAmount(p.amt,p.unit)):''}</b><span>${esc(stripQty(line,p))}</span></li>`; }).join('');
  const steps=(r.steps||[]).map(s=>`<li data-a="stepDone">${esc(String(s))}</li>`).join('');
  const ph=photoOf(r,owner,rid);
  openSheet(`${ph? `<div class="photo-hero" style="${artStyle(ph,rid)}"></div>`:''}<div class="hero">${ph?'':`<div class="thumb" style="background:${tint(rid)}">${recipeEmoji(r)}</div>`}
      <div><h2 style="margin:0" data-notr>${esc(r.title)}</h2><div class="meta">by ${esc(nameOf(owner))} · ${esc(r.servings||'?')} servings${r.time? ' · '+esc(r.time)+' min':''}</div></div></div>
    <div class="row wrap">${mine? `<button class="btn sm" data-a="openRecipe" data-id="${esc(rid)}">Open my recipe</button>`
      : saved? `<button class="btn sm" data-a="openRecipe" data-id="${esc(saved.id)}">✓ Saved · open</button>`
      : `<button class="btn primary sm" data-a="saveShared" data-o="${esc(owner)}" data-id="${esc(rid)}">＋ Save to my recipes</button>`}
      ${!mine && ME.isAdmin? `<button class="btn danger sm" data-a="modRemove" data-o="${esc(owner)}" data-id="${esc(rid)}">Remove from book</button>`:''}</div>
    ${r.macros && +r.macros.cal? macroTiles(r.macros)+`<div class="mfine">Per serving (recipe makes ${esc(r.servings||'?')}) · fiber ${Math.round(+r.macros.fiber||0)}g · estimated from the ingredients.</div>`
      : `<div class="macro-box"><span>No macros yet${mine? '' : ' — they’re estimated when you save a copy'}.</span>${mine && AI_ON? `<button class="btn lime sm" data-a="estimateShared" data-id="${esc(rid)}">✨ Estimate</button>`:''}</div>`}
    ${(r.tags||[]).length? `<p class="meta mt">${(r.tags||[]).map(t=>esc(String(t))).join(' · ')}</p>`:''}
    ${r._trError? `<p class="sub" style="color:var(--warn)">${esc(r._trError)} <a href="#" data-a="retryTr" data-id="${esc(rid)}">${LANG==='pt'?'Tentar outra vez':'Try again'}</a></p>` : r._translating? `<p class="sub">${LANG==='pt'?'A traduzir…':'Translating…'}</p>`:''}
    <h3 class="mt">Ingredients</h3><ul class="ing" data-notr>${ings||`<li>${tr('No ingredients listed.')}</li>`}</ul>
    ${steps? `<h3 class="mt">Steps</h3><ol class="steps" data-notr>${steps}</ol>`:''}
    ${r.notes? `<h3 class="mt">Notes</h3><p style="white-space:pre-wrap" data-notr>${esc(r.notes)}</p>`:''}
    ${r.source? `<p class="mt"><a href="${esc(safeUrl(r.source))}" target="_blank" rel="noopener">Original source ↗</a></p>`:''}`, {kind:'shared', owner, rid});
  if (keepScroll) sheet.scrollTop=scroll;
}
function stripQty(line,p){
  // show the ingredient text without its leading quantity/unit
  let s=String(line).replace(/^[-–•*▢☐□•✔✓]+\s*/,'');
  if (p.amt==null) return s;
  const pt=/[ãõçáéíóúâê]|\bde\b|\bcolher|\bchávena|\blata/i.test(s);
  if (pt){ s=s.replace(/(\d)([½⅓⅔¼¾⅛])/g,'$1 $2'); for (const [re,u] of PT_MEASURES) s=s.replace(re,u); s=s.replace(/^(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l|mg)\b/i,'$1 $2').replace(/\s+/g,' ').trim(); }
  const m=s.match(NUM_RE); if (m){ s=s.slice(m[0].length); const r=s.match(RANGE_RE); if (r) s=s.slice(r[0].length); }
  else s=s.replace(/^(a|an|one)\s+/i,'');
  if (p.unit){
    const w=s.split(' '); const t0=(w[0]||'').toLowerCase().replace(/\.$/,'');
    if ((t0==='fl'||t0==='fluid') && w.length>1) w.splice(0,2); else if (ALIASES[t0]) w.shift();
    s=w.join(' ').replace(/^(of|de|do|da|dos|das)\s+/i,'');
    if (p.unit && !UNITS[p.unit].f){ const re=new RegExp('\\b'+UNITS[p.unit].l+'s?\\b','i'); if (!/^\s*$/.test(s.replace(re,''))) s=s.replace(re,'').replace(/\s+,/,',').replace(/\s+/g,' ').trim(); }
  }
  return s.trim().replace(/^(de|do|da|dos|das)\s+/i,'');
}
function safeUrl(u){ try{ const x=new URL(u); return /^https?:$/.test(x.protocol)? x.href : '#'; }catch(e){ return '#'; } }

function sheetEditor(r){
  r=r||{};
  const ownerIsMe=!r.owner || r.owner===ME.id;
  const shareBox = ME.isAdmin? (ownerIsMe? `<p class="note mt">🌍 ${tr('Your recipes are visible to everyone.')}</p>` : '')
    : `<label class="row mt" style="gap:8px;align-items:flex-start"><input type="checkbox" name="share" ${(!r.id || ['pending','public'].includes(r.status))?'checked':''} style="margin-top:3px"> <span>🌍 ${tr('Share with everyone')} <small class="meta" style="display:block">${tr('It becomes visible after the admin approves it.')}</small></span></label>`;
  UI.editShare=shareBox;
  UI.editPhoto = r.photo? {url:r.photo} : '';
  openSheet(`<h2>${r.id? 'Edit recipe':'New recipe'}</h2>
  <form data-f="saveRecipe">
    <input type="hidden" name="id" value="${esc(r.id||'')}">
    <label class="lb">Photo of the finished dish</label>
    <div class="photo-pick"><div class="photo-prev ${r.photo?'has':''}" id="photoPrev" style="${r.photo? `background-image:url('${esc(r.photo)}')`:''}">${r.photo?'':'📷'}</div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">
        <label class="btn sm filebtn"><span id="photoBtnTxt">${r.photo?'Change photo':'Add photo'}</span><input type="file" accept="image/*" data-photo="1"></label>
        <button type="button" class="btn ghost sm ${r.photo?'':'hide'}" id="photoRm" data-a="photoRemove">Remove</button>
      </div></div>
    <label class="lb">Title</label><input class="field" name="title" required value="${esc(r.title||'')}" placeholder="e.g. Lemon garlic chicken bowls">
    <div class="three"><div><label class="lb">Emoji</label><input class="field" name="emoji" maxlength="4" value="${esc(r.emoji||'')}" placeholder="🍗"></div>
      <div><label class="lb">Servings</label><input class="field" name="servings" type="number" min="1" inputmode="numeric" value="${esc(r.servings||4)}"></div>
      <div><label class="lb">Time (min)</label><input class="field" name="time" type="number" min="0" inputmode="numeric" value="${esc(r.time||'')}"></div></div>
    <label class="lb">Meal type (pick one or more)</label>
    <div class="tags" style="padding-top:0">${MEAL_TYPES.map(([k,l,e])=>`<button type="button" class="tag ${mealTypes(r).includes(k)&&(r.title||r.meal)?'on':''}" data-a="edType" data-v="${k}">${e} ${l}</button>`).join('')}</div>
    <input type="hidden" name="meal" id="edMeal" value="${esc((r.title||r.meal)? mealTypes(r).join(','):'')}">
    <label class="lb">Tags (comma separated)</label><input class="field" name="tags" value="${esc((r.tags||[]).join(', '))}" placeholder="chicken, high protein, quick">
    <label class="lb">Ingredients — one per line</label><textarea class="field" name="ingredients" rows="8" placeholder="1.5 lb chicken breast&#10;3 garlic cloves, minced&#10;1 cup rice">${esc((r.ingredients||[]).join('\n'))}</textarea>
    <label class="lb">Steps — one per line</label><textarea class="field" name="steps" rows="6">${esc((r.steps||[]).join('\n'))}</textarea>
    <label class="lb">Notes</label><textarea class="field" name="notes" rows="2" style="min-height:60px">${esc(r.notes||'')}</textarea>
    <label class="lb">Source link</label><input class="field" name="source" value="${esc(r.source||'')}" placeholder="https://…">
    ${UI.editShare||''}
    <div class="row mt"><button class="btn primary block" type="submit">Save recipe</button></div>
    <div class="row mt"><button class="btn ghost block" type="button" data-a="closeSheet">Cancel</button></div>
  </form>`, {kind:'editor'});
}

function sheetImport(){
  openSheet(`<h2>Import a recipe</h2>
    <label class="lb">From a recipe website</label>
    <div class="row"><input class="field" id="impUrl" type="url" inputmode="url" placeholder="https://… paste the recipe page link"><button class="btn primary" data-a="urlImport" id="urlBtn">Import</button></div>
    <label class="lb" style="margin-top:18px">Or paste the recipe text</label>
    <p class="sub">From a TikTok/Instagram caption, a message, or your notes${AI_ON?' — or add a screenshot':''}.</p>
    <textarea class="field mt" id="impText" rows="7" placeholder="Paste the recipe here…"></textarea>
    ${AI_ON? `<label class="lb">Screenshot (optional)</label><input class="field" type="file" id="impImg" accept="image/*">`:''}
    <div class="row mt">${AI_ON? `<button class="btn primary block" data-a="aiImport" id="aiBtn">✨ Read it with AI</button>`:''}</div>
    <div class="row mt"><button class="btn ${AI_ON?'ghost':'primary'} block" data-a="quickImport">Quick parse (no AI)</button></div>
    <p class="note">You'll see the recipe in the editor to check before saving.</p>`, {kind:'import'});
}

function sheetPicker(di){
  const recipes=allRecipes().sort((a,b)=>(isFav(b)?1:0)-(isFav(a)?1:0)||a.title.localeCompare(b.title));
  const slot=S.settings.autoSlot||'Dinner';
  UI.pick={di, slot, servings:S.settings.servings||2, q:'', all:false};
  const d=parseYmd(addDays(UI.week,di));
  openSheet(`<h2>Add to ${DAYS[di]} ${d.getDate()}</h2>
    ${recipes.length? `<div class="seg" id="slotSeg">${SLOTS.map(s=>`<button data-a="pickSlot" data-v="${s}" class="${s===slot?'on':''}">${s}</button>`).join('')}</div>
    <div class="row mt" style="justify-content:space-between"><span class="meta">Servings</span>${stepper('pick', UI.pick.servings)}</div>
    ${(()=>{ const wk=getWeek(UI.week,false); const bs=weekBatches(wk).filter(b=>b.used<b.e.servings && S.recipes[b.e.rid]);
      return bs.length? `<label class="lb">🍳 ${tr('From your batch cooking')}</label>`+bs.map(b=>{ const rr=S.recipes[b.e.rid];
        return `<button class="pick" data-a="pickPortion" data-id="${esc(b.e.id)}"><div class="thumb" style="${artStyle(rr.photo,rr.id)}">${rr.photo?'':recipeEmoji(rr)}</div><div><b data-notr>${esc(V(rr).title)}</b><div class="meta">${b.e.servings-b.used} ${tr('portions left')}</div></div></button>`; }).join('') : ''; })()}
    <div class="sbox mt"><input class="search" id="pickQ" type="search" enterkeyhint="search" placeholder="Search" data-in="pickQ" autocomplete="off"><button type="button" class="sclear hide" data-a="clearPickQ" aria-label="Clear search">✕</button></div>
    <div class="mt" id="pickList">${pickList('')}</div>` :
    `<div class="empty"><p>You don't have any recipes yet.</p><button class="btn primary" data-a="goRecipes">Add recipes</button></div>`}`, {kind:'picker'});
}
function pickList(q){
  q=(q||'').toLowerCase();
  const type=slotType(UI.pick.slot);
  const all=allRecipes().filter(r=>!q || r.title.toLowerCase().includes(q) || (V(r).title||'').toLowerCase().includes(q) || (r.tags||[]).some(t=>t.includes(q)));
  const typed=all.filter(r=>fitsSlot(r, UI.pick.slot));
  const showAll=UI.pick.all || !typed.length;
  const list=showAll? all : typed;
  const head = `<div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="meta">${showAll? 'All recipes' : `${typeLabel(type)} recipes · ${typed.length}`}</span>
    ${typed.length && all.length>typed.length? `<button class="btn ghost sm" data-a="pickAll">${showAll? 'Only '+typeLabel(type).toLowerCase() : 'Show all'}</button>`:''}</div>`;
  return head + list
    .sort((a,b)=>(isFav(b)?1:0)-(isFav(a)?1:0)||a.title.localeCompare(b.title))
    .map(r=>`<button class="pick" data-a="pickRecipe" data-id="${esc(r.id)}"><div class="thumb" style="${artStyle(r.photo,r.id)}">${r.photo?'':recipeEmoji(r)}</div>
      <div><b data-notr>${esc(V(r).title)}</b>${isFav(r)?' ★':''}<div class="meta">${r.time? esc(r.time)+' min · ':''}${r.macros? macroLine(r.macros)+' · ':''}${(r.tags||[]).slice(0,2).map(esc).join(', ')}</div></div></button>`).join('') || '<p class="meta">No matches.</p>';
}

function sheetEntry(di,id){
  const week=getWeek(UI.week,false); const e=week.days[di].find(x=>x.id===id); if (!e) return;
  const r=S.recipes[e.rid];
  UI.entry={di,id};
  const head=`<div class="hero"><div class="thumb" style="${artStyle(r&&r.photo,e.rid)}">${r?(r.photo?'':recipeEmoji(r)):'❔'}</div><div><h2 style="margin:0" data-notr>${esc(r?V(r).title:'Deleted recipe')}</h2>`;
  const actions=`<div class="row wrap mt">${r?`<button class="btn sm" data-a="openRecipe" data-id="${esc(r.id)}">📖 View recipe</button>`:''}
      <button class="btn sm" data-a="swap" data-di="${di}" data-id="${esc(id)}">↻ Swap</button>
      <button class="btn danger sm" data-a="removeEntry">Remove</button></div>`;
  if (e.batch){
    const used=batchUsed(week,id), portions=[];
    week.days.forEach((l,d)=>l.forEach(x=>{ if (x.of===id) portions.push(`${DAYS[d]} · ${tr(x.slot||'Dinner')} · ${x.servings}`); }));
    openSheet(`${head}<div class="meta">${DAYS[di]} · 🍳 ${tr('Batch cooking')}</div></div></div>
      <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions to cook')}</span>${stepper('entry', e.servings||1)}</div>
      <p class="note"><b>${used}/${e.servings}</b> ${tr('portions planned')}${portions.length? ':<br>'+portions.map(esc).join('<br>') : ''}</p>
      <div class="row mt"><button class="btn primary block" data-a="splitOpen" data-id="${esc(id)}">➕ ${tr('Split into days')}</button></div>
      <label class="lb">${tr('Cook on')}</label><div class="daypick">${DAYS.map((d,i)=>`<button data-a="moveEntry" data-i="${i}" class="${i===di?'on':''}">${d}</button>`).join('')}</div>
      <p class="sub">${tr('Removing the cook also removes its portions.')}</p>${actions}`, {kind:'entry'});
    return;
  }
  const portion=!!e.of;
  openSheet(`${head}<div class="meta">${DAYS[di]} · ${esc(e.slot||'Dinner')}${portion? ' · '+tr('from your batch') : e.leftover?' · leftovers':''}</div></div></div>
    ${portion? `<div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions')}</span>${stepper('entry', e.servings||1)}</div><p class="note">${tr('Comes from your batch cooking, so it adds nothing extra to the grocery list.')}</p>`
      : e.leftover? `<p class="note">This is leftovers from an earlier cook, so it doesn't add anything to the grocery list.</p>`
      : `<div class="row mt" style="justify-content:space-between"><span class="meta">Servings to cook</span>${stepper('entry', e.servings||1)}</div>`}
    <label class="lb">Meal</label><div class="seg">${SLOTS.map(s=>`<button data-a="entrySlot" data-v="${s}" class="${s===(e.slot||'Dinner')?'on':''}">${s}</button>`).join('')}</div>
    <label class="lb">${tr('Move to')}</label><div class="daypick">${DAYS.map((d,i)=>`<button data-a="moveEntry" data-i="${i}" class="${i===di?'on':''}">${d}</button>`).join('')}</div>
    ${actions}`, {kind:'entry'});
}

function sheetAuto(keep){
  const s=S.settings;
  if (!keep || !UI.auto) UI.auto={ days:[...(s.autoDays7||[0,1,2,3,4,5,6])], slots:[...(s.autoSlots||['Breakfast','Lunch','Dinner','Snack'])], servings:s.servings||2,
    batch:s.autoBatch!==false, prep2:s.autoPrep2!==false, keep:s.autoKeep!==false, variety:Object.assign({breakfast:2, main:4, snack:2}, s.autoVariety||{}) };
  const o=UI.auto, n=allRecipes().length;
  const vrow=(k,label)=>`<div class="row" style="justify-content:space-between;margin-top:6px"><span class="meta">${tr(label)}</span>${stepper('v-'+k, o.variety[k])}</div>`;
  const scroll=sheet.scrollTop;
  openSheet(`<h2>✨ ${tr('Plan my week')}</h2><p class="sub">${weekLabel(UI.week)}</p>
    ${n? '' : '<p class="note">Add a few recipes first — auto-plan picks from your library.</p>'}
    <label class="lb">Which days</label><div class="daypick">${DAYS.map((d,i)=>`<button data-a="autoDay" data-i="${i}" class="${o.days.includes(i)?'on':''}">${d}</button>`).join('')}</div>
    <label class="lb">${tr('Which meals')}</label><div class="tags" style="padding-top:0">${SLOTS.map(x=>`<button class="tag ${o.slots.includes(x)?'on':''}" data-a="autoSlotT" data-v="${x}">${tr(x)}</button>`).join('')}</div>
    <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions per meal')}</span>${stepper('auto', o.servings)}</div>
    <label class="lb">${tr('How do you cook?')}</label><div class="seg"><button data-a="autoBatch" data-v="1" class="${o.batch?'on':''}">🍳 ${tr('Batch cook')}</button><button data-a="autoBatch" data-v="0" class="${!o.batch?'on':''}">${tr('Cook every day')}</button></div>
    ${o.batch? `<label class="row mt" style="gap:10px;cursor:pointer"><input type="checkbox" id="autoPrep2" ${o.prep2?'checked':''} style="width:20px;height:20px"> <span>${tr('Second prep day on')} ${DOW_LONG[(WS+3)%7]} <small class="meta">(${tr('keeps food fresh')})</small></span></label>`:''}
    <label class="lb">${tr('Different recipes this week')}</label>
    ${o.slots.includes('Breakfast')? vrow('breakfast','Breakfast'):''}
    ${o.slots.some(x=>x==='Lunch'||x==='Dinner')? vrow('main','Lunch/Dinner'):''}
    ${o.slots.includes('Snack')? vrow('snack','Snack'):''}
    <label class="row mt" style="gap:10px;cursor:pointer"><input type="checkbox" id="autoKeep" ${o.keep?'checked':''} style="width:20px;height:20px"> <span>Keep meals I already planned</span></label>
    <p class="note">${tr('Favorites come up more often and last week’s recipes less often. Batch-cooked recipes alternate between lunch and dinner so you don’t eat the same thing twice in a day. You can swap or move anything after.')}</p>
    ${goals().kcal||goals().protein? `<p class="note">🎯 ${tr('Using your goals')}: ${goals().kcal? goals().kcal.toLocaleString()+' kcal':''}${goals().kcal&&goals().protein?' · ':''}${goals().protein? goals().protein+'g '+tr('protein'):''}. ${tr('Recipes without macros are picked less often.')}</p>` : `<p class="note"><a href="#" data-a="goalsOpen">🎯 ${tr('Set daily macro goals')}</a> ${tr('and auto-plan will aim for them.')}</p>`}
    <div class="row mt"><button class="btn primary block" data-a="runAuto" ${n?'':'disabled'}>Plan my week</button></div>`, {kind:'auto'});
  if (keep) sheet.scrollTop=scroll;
}

function sheetPlanRecipe(id, keep){
  const r=S.recipes[id]; if (!r) return;
  if (!keep || !UI.pr || UI.pr.id!==id) UI.pr={id, week:(UI.week && UI.week>=weekKey(new Date()))? UI.week : weekKey(new Date()), reps:1, mode:'batch', cookDay:0, cook:r.servings||4, cells:[], days:[], slot:S.settings.autoSlot||'Dinner', per:S.settings.servings||1, servings:S.settings.servings||2};
  const P=UI.pr, planned=P.cells.length*P.per, occ=occupiedMeals(P.week);
  const daypick=(action, sel, mark)=>`<div class="daypick">${DAYS.map((d,i)=>`<button data-a="${action}" data-i="${i}" class="${sel(i)?'on':''} ${mark&&mark(i)?'occ':''}">${d}</button>`).join('')}</div>`;
  const summary = !P.cells.length? `<p class="note">${tr('Tap the meals where you will eat it.')}</p>`
    : `<p class="note"><b>${planned}</b> ${tr('of')} <b>${P.cook}</b> ${tr('portions planned')}${planned<P.cook? ` · ${P.cook-planned} ${tr('left for later')}` : planned>P.cook? ` · <span style="color:var(--warn)">${tr('more than you will cook')}</span>` : ' ✓'}</p>`;
  const body = P.mode==='batch'? `
    <label class="lb">${tr('Cook on')}</label>${daypick('prCook', i=>i===P.cookDay)}
    <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions to cook')} <small>(${tr('recipe makes')} ${esc(r.servings||'?')})</small></span>${stepper('prc', P.cook)}</div>
    <label class="lb">${tr('Eat on')}</label>${mealGrid('prCell', (i,s)=>P.cells.includes(i+'|'+s), occ)}${occupiedLegend(occ, P.cells)}
    <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions per meal')}</span>${stepper('prp', P.per)}</div>
    ${summary}`
  : `
    <label class="lb">Days</label>${daypick('prDay', i=>P.days.includes(i), i=>occ.has(i+'|'+P.slot))}
    ${[...occ.keys()].some(k=>k.endsWith('|'+P.slot))? `<p class="note"><span class="occ-dot"></span> ${tr('Days that already have a')} ${esc(tr(P.slot).toLowerCase())}: <span data-notr>${DAYS.map((d,i)=>occ.has(i+'|'+P.slot)? `<b>${d}</b> ${esc(occ.get(i+'|'+P.slot).join(', '))}` : '').filter(Boolean).join(' · ')}</span></p>`:''}
    <label class="lb">Meal</label><div class="seg">${SLOTS.map(x=>`<button data-a="prSlot" data-v="${x}" class="${x===P.slot?'on':''}">${x}</button>`).join('')}</div>
    <div class="row mt" style="justify-content:space-between"><span class="meta">Servings</span>${stepper('pr', P.servings)}</div>
    <p class="note">${tr('Each day is cooked separately, so each one goes on the grocery list.')}</p>`;
  const scroll=sheet.scrollTop;
  const wkPick=`<label class="lb">${tr('Week')}</label><div class="row" style="justify-content:space-between;gap:8px">
      <button class="btn sm" data-a="prWk" data-d="-1" aria-label="Previous week">‹</button>
      <div style="text-align:center;flex:1"><small class="meta">${tr(relWeek(P.week))}</small><br><b>${weekLabel(P.week)}</b></div>
      <button class="btn sm" data-a="prWk" data-d="1" aria-label="Next week">›</button></div>
    <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Repeat for')} <small>(${tr('weeks in a row')})</small></span>${stepper('prw', P.reps)}</div>
    ${P.reps>1? `<p class="note">${tr('Same days and meals every week, until')} ${weekLabel(addDays(P.week,7*(P.reps-1)))}.</p>`:''}`;
  openSheet(`<h2 data-notr>${tr('Add')} “${esc(V(r).title)}”</h2>
    ${wkPick}
    <div class="seg mt"><button data-a="prMode" data-v="batch" class="${P.mode==='batch'?'on':''}">🍳 ${tr('Cook once & split')}</button><button data-a="prMode" data-v="each" class="${P.mode!=='batch'?'on':''}">${tr('Separate meals')}</button></div>
    ${body}
    <div class="row mt"><button class="btn primary block" data-a="prSave">Add to plan</button></div>`, {kind:'planRecipe'});
  if (keep) sheet.scrollTop=scroll;
}
// Split an existing batch into more days
function sheetSplit(cookId, keep){
  const week=getWeek(UI.week,true); const f=findEntry(week, cookId); if (!f) return;
  const r=S.recipes[f.e.rid];
  if (!keep || !UI.split || UI.split.id!==cookId) UI.split={id:cookId, cells:[], per:S.settings.servings||1};
  const P=UI.split, used=batchUsed(week,cookId), left=f.e.servings-used, planned=P.cells.length*P.per;
  const taken=new Set(); week.days.forEach((l,d)=>l.forEach(x=>{ if (x.of===cookId) taken.add(d+'|'+x.slot); }));
  const scroll=sheet.scrollTop;
  openSheet(`<h2 data-notr>${esc(r? V(r).title : '')}</h2>
    <p class="sub">🍳 ${tr('Cook')} ${f.e.servings} ${tr('portions')} · ${used} ${tr('already planned')} · <b>${left}</b> ${tr('left')}</p>
    <label class="lb">${tr('Eat on')}</label>${mealGrid('spCell', (i,s)=>P.cells.includes(i+'|'+s), occupiedMeals(UI.week))}${occupiedLegend(occupiedMeals(UI.week), P.cells)}
    <div class="row mt" style="justify-content:space-between"><span class="meta">${tr('Portions per meal')}</span>${stepper('spp', P.per)}</div>
    ${P.cells.length? `<p class="note"><b>${planned}</b> ${tr('of')} <b>${left}</b> ${tr('remaining portions')}${planned>left? ` · <span style="color:var(--warn)">${tr('more than you will cook')}</span>`:''}</p>`:''}
    <div class="row mt"><button class="btn primary block" data-a="spSave">${tr('Add portions')}</button></div>`, {kind:'split'});
  if (keep) sheet.scrollTop=scroll;
}

function sheetSettings(){
  openSheet(`<h2>Settings</h2>
    <form data-f="saveSettings">
    <label class="lb">Language</label><select class="field" name="lang"><option value="en" ${LANG==='en'?'selected':''}>English</option><option value="pt" ${LANG==='pt'?'selected':''}>Português</option></select>
    <div class="gi mt" style="cursor:pointer" data-a="profile">${avatarHTML(ME.id,44)}<div class="nm"><span data-notr>${esc(ME.name||'')}</span><small data-notr>${esc(placeOf(ME.id)||ME.email)}</small></div><span class="btn sm">✏️ ${tr('Edit')}</span></div>
    <label class="lb">Week starts on (your meal prep day)</label><select class="field" name="weekStart">${DOW_LONG.map((d,i)=>`<option value="${i}" ${i===WS?'selected':''}>${d}</option>`).join('')}</select>
    <label class="lb">${tr('Reminders shortcut name')}</label><input class="field" name="remShortcut" value="${esc(S.settings.remShortcut||'Prep Compras')}">
    <label class="lb">${tr('Apple Health shortcut name')}</label><input class="field" name="healthShortcut" value="${esc(S.settings.healthShortcut||'Prep Health')}">
    <label class="lb">Default servings per meal</label><input class="field" type="number" min="1" name="servings" value="${esc(S.settings.servings||2)}" inputmode="numeric">
    <label class="lb">Staples you always have (hidden from the main list)</label><input class="field" name="staples" value="${esc(S.settings.staples||'')}">
    <div class="row mt"><button class="btn primary block" type="submit">Save</button></div></form>
    <div class="row wrap mt" style="gap:8px"><button class="btn sm" data-a="help">❓ ${L2('Ajuda e dicas','Help & tips')}</button><button class="btn sm" data-a="goalsOpen">🎯 ${tr('Macro goals')}</button><button class="btn sm" data-a="news">✨ ${tr('What’s new')}</button><button class="btn sm" data-a="contact">💬 ${tr('Contact us')}</button><button class="btn sm" data-a="invites">🎟️ ${tr('Invite friends')}</button><button class="btn sm" data-a="pwOpen">🔑 ${tr('Password')}</button>
    ${ME.isAdmin? `<button class="btn sm" data-a="review">🛡️ ${tr('Approvals')}${reviewCount()? ' · '+reviewCount():''}</button><button class="btn sm" data-a="users">👥 ${tr('Users')}</button><button class="btn sm" data-a="inbox">📥 ${tr('Messages')}${REVIEW.fbNew? ' · '+REVIEW.fbNew:''}</button>`:''}</div>
    <h3 class="mt">Account</h3><p class="note">Signed in as <b>${esc(ME.email)}</b>. ${tr('Your plans are private. Recipes you share become visible to everyone once the admin approves them.')}</p>
    <div class="row mt"><button class="btn ghost sm" data-a="signOut">Sign out</button></div>
    <h3 class="mt">Backup</h3><p class="sub">Copy all your data as text, or paste a backup (it's added to what you have). This also moves recipes over from the Claude version of Prep.</p>
    <div class="row wrap mt"><button class="btn sm" data-a="exportData">📋 Copy backup</button><button class="btn sm" data-a="showImportData">Paste a backup</button><button class="btn sm" data-a="importFile" id="impFileBtn">📁 Import a file</button></div>
    <input type="file" id="impFile" accept=".json,application/json" class="hide">
    <div id="impData" class="hide mt"><textarea class="field" id="impDataText" placeholder="Paste backup text"></textarea><button class="btn primary sm mt" data-a="importData" id="impDataBtn">Import</button></div>`, {kind:'settings'});
}
const COUNTRIES=['Portugal','Brasil','Estados Unidos','Reino Unido','França','Espanha','Suíça','Luxemburgo','Alemanha','Bélgica','Países Baixos','Irlanda','Itália','Canadá','Angola','Moçambique','Cabo Verde','Guiné-Bissau','São Tomé e Príncipe','Timor-Leste','Macau','Austrália','África do Sul','Venezuela','México','Argentina'];
function sheetName(){ sheetProfile(true); }
function sheetProfile(first){
  UI.avatarNew=null; UI.avatarDel=false;
  const av=ME.avatar;
  openSheet(`<h2>${first? (ME.name? tr('Complete your profile')+' 👋' : 'Welcome to Prep 👋') : tr('Your profile')}</h2>
    <p class="sub">${tr('Friends see your name, city and photo on recipes and photos you share.')}</p>
    <form data-f="saveProfile">
    <div class="photo-pick mt"><div class="photo-prev ${av?'has':''}" id="avPrev" style="border-radius:50%;${av? `background-image:url('${esc(av)}')`:''}">${av?'':'🙂'}</div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">
        <label class="btn sm filebtn"><span>${av? tr('Change photo') : tr('Add a photo (optional)')}</span><input type="file" accept="image/*" data-avatar="1"></label>
        <button type="button" class="btn ghost sm ${av?'':'hide'}" id="avRm" data-a="avRemove">${tr('Remove')}</button></div></div>
    <label class="lb">${tr('Name')}</label><input class="field" name="name" maxlength="40" required autocomplete="given-name" value="${esc(ME.name||'')}" placeholder="${esc(tr('Your first name'))}">
    <label class="lb">${tr('Country')}</label><input class="field" name="country" maxlength="60" required list="countryList" value="${esc(ME.country||'')}" placeholder="Portugal" autocomplete="country-name">
    <datalist id="countryList">${COUNTRIES.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
    <label class="lb">${tr('City or state')}</label><input class="field" name="city" maxlength="60" required value="${esc(ME.city||'')}" placeholder="${esc(tr('e.g. Lisbon or Indiana'))}" autocomplete="address-level2">
    <label class="lb">${tr('Phone (optional — only the admin sees it)')}</label><input class="field" name="phone" type="tel" maxlength="40" value="${esc(ME.phone||'')}" placeholder="+351 …" autocomplete="tel">
    ${first && !ME.hasPw? `<label class="lb">${tr('Create a password (optional)')}</label><input class="field" name="pw" type="password" minlength="8" autocomplete="new-password" placeholder="${esc(tr('So you can sign in without an email code'))}">`:''}
    <div class="row mt"><button class="btn primary block" type="submit">${first? tr('Continue') : tr('Save')}</button></div></form>`, {kind:'profile'});
}

async function saveProfileForm(f){
  const fd=new FormData(f); const name=String(fd.get('name')||'').trim(); if (!name) return;
  const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent=tr('Saving…');
  let avatar=ME.avatar||'';
  try{
    if (UI.avatarNew) avatar=await api.uploadPhoto(ME.id, UI.avatarNew);
    else if (UI.avatarDel) avatar='';
  }catch(e){ toast(tr('Couldn’t upload the photo — saved without it.')); }
  const old=ME.avatar;
  const p={name, country:String(fd.get('country')||'').trim(), city:String(fd.get('city')||'').trim(), avatar};
  try{ if (POP_OK) await api.saveProfile(ME.id, p); else await api.saveName(ME.id, name); }
  catch(e){ btn.disabled=false; btn.textContent=tr('Save'); toast(tr('Couldn’t save — try again.')); return; }
  Object.assign(ME, p); PROFILES[ME.id]={id:ME.id, ...p}; NAMES[ME.id]=name;
  const phone=String(fd.get('phone')||'').trim(); if (phone!==(ME.phone||'')){ ME.phone=phone; api.savePhone(phone).catch(()=>{}); }
  const pw=String(fd.get('pw')||''); if (pw.length>=8){ try{ await api.setPassword(pw); ME.hasPw=true; }catch(e){ toast(tr('Couldn’t save the password — try again in Settings.')); } }
  if (old && old!==avatar && isOurPhoto(old) && old.includes('/'+ME.id+'/')) api.deletePhoto(old).catch(()=>{});
  closeSheet(); toast(tr('Profile saved'));
}
/* ============ Cook mode ============ */
let COOK=null, WAKE=null, COOK_TICK=null, AUDIO=null;
const TIMER_RX=/(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|a|to|ou|or)\s*(\d+(?:[.,]\d+)?))?\s*(horas?|hours?|hrs?|h|minutos?|minutes?|mins?|min|segundos?|seconds?|secs?|seg|s)\b/gi;
function stepTimers(text){
  const out=[]; let m; TIMER_RX.lastIndex=0;
  while ((m=TIMER_RX.exec(text))){ const n=parseFloat(m[1].replace(',','.')); const u=m[3].toLowerCase();
    const mult=/^h/.test(u)? 3600 : /^(s|seg|sec)/.test(u)? 1 : 60; const sec=Math.round(n*mult);
    if (sec>=10 && sec<=6*3600) out.push({sec, label:m[0].trim()}); }
  return out;
}
function fmtClock(sec){ sec=Math.max(0,Math.round(sec)); const h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), s=sec%60; return (h? h+':'+String(m).padStart(2,'0') : m)+':'+String(s).padStart(2,'0'); }
function fmtDur(sec){ return sec>=3600? (Math.round(sec/360)/10+' h').replace('.0','') : sec>=60? Math.round(sec/60)+' min' : sec+' s'; }
async function wakeOn(){ try{ if ('wakeLock' in navigator && !WAKE) { WAKE=await navigator.wakeLock.request('screen'); WAKE.addEventListener('release', ()=>{ WAKE=null; }); } }catch(e){ WAKE=null; } }
function wakeOff(){ try{ WAKE && WAKE.release(); }catch(e){} WAKE=null; }
document.addEventListener('visibilitychange', ()=>{ if (document.visibilityState==='visible' && COOK) wakeOn(); });
function beep(){
  try{ AUDIO=AUDIO||new (window.AudioContext||window.webkitAudioContext)(); const t0=AUDIO.currentTime;
    for (let i=0;i<3;i++){ const o=AUDIO.createOscillator(), g=AUDIO.createGain(); o.frequency.value=880; o.connect(g); g.connect(AUDIO.destination);
      g.gain.setValueAtTime(0.0001,t0+i*0.45); g.gain.exponentialRampToValueAtTime(0.4,t0+i*0.45+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t0+i*0.45+0.35); o.start(t0+i*0.45); o.stop(t0+i*0.45+0.4); } }catch(e){}
  try{ navigator.vibrate && navigator.vibrate([300,150,300,150,300]); }catch(e){}
}
function startCook(rid, sv){
  const r0=S.recipes[rid]; if (!r0) return; const r=V(r0);
  if (!(r.steps||[]).length){ toast(tr('This recipe has no steps yet.')); return; }
  COOK={rid, i:0, sv:sv||r.servings||1, timers:[], showIng:false};
  try{ AUDIO=AUDIO||new (window.AudioContext||window.webkitAudioContext)(); AUDIO.resume&&AUDIO.resume(); }catch(e){}
  // reuse the open sheet's history entry, so Back leaves cooking mode
  const reuse=SHEET_HIST && !BACK_PENDING;
  if (UI.sheet){ if (reuse){ SHEET_HIST=false; closeSheet(true); } else closeSheet(); }
  const el=$('#cook'); el.classList.remove('hide'); document.body.classList.add('cooking'); lockPage(true);
  if (reuse) COOK.hist=true; else if (!BACK_PENDING){ try{ history.pushState({prepCook:1}, ''); COOK.hist=true; }catch(e){} }
  wakeOn(); renderCook();
  clearInterval(COOK_TICK); COOK_TICK=setInterval(tickCook, 1000);
}
function stopCook(fromHistory){
  if (!COOK) return; const hadHist=COOK.hist; COOK=null; clearInterval(COOK_TICK); wakeOff();
  $('#cook').classList.add('hide'); $('#cook').innerHTML=''; document.body.classList.remove('cooking'); lockPage(false);
  if (hadHist && !fromHistory){ BACK_PENDING=true; try{ history.back(); }catch(e){ BACK_PENDING=false; } }
}
window.addEventListener('popstate', ()=>{ if (COOK && !BACK_PENDING){ if (COOK.timers.some(t=>!t.done)){ try{ history.pushState({prepCook:1}, ''); }catch(e){} toast(tr('A timer is running — tap ✕ to leave cooking mode.')); return; } stopCook(true); } });
function tickCook(){
  if (!COOK) return; const now=Date.now(); let fired=false;
  COOK.timers.forEach(t=>{ if (!t.done && !t.paused && now>=t.end){ t.done=true; fired=true; } });
  if (fired){ beep(); toast('⏰ '+tr('Time’s up!')); }
  const z=$('#cookTimers'); if (z) z.innerHTML=cookTimersHTML();
}
function cookTimersHTML(){
  if (!COOK || !COOK.timers.length) return '';
  const now=Date.now();
  return COOK.timers.map(t=>{ const left=t.done? 0 : t.paused? t.left : (t.end-now)/1000;
    return `<div class="ctimer ${t.done?'done':''}"><span>⏱ ${tr('Step')} ${t.step+1} · ${esc(fmtDur(t.sec))}</span><b>${t.done? tr('Done!') : fmtClock(left)}</b>
      ${t.done? '' : `<button class="cbtn sm" data-a="cookPause" data-id="${t.id}">${t.paused?'▶':'❚❚'}</button>`}<button class="cbtn sm" data-a="cookTimerX" data-id="${t.id}" aria-label="Remove">✕</button></div>`; }).join('');
}
function renderCook(){
  if (!COOK) return; const r0=S.recipes[COOK.rid]; if (!r0) return stopCook(); const r=V(r0);
  const steps=r.steps||[], i=COOK.i, n=steps.length, txt=steps[i]||'';
  const timers=stepTimers(txt);
  const factor=COOK.sv/(r.servings||1);
  const ings=(r.ingredients||[]).map(line=>{ const p=parseIng(line); return `<li><b>${p.amt!=null? esc(fmtAmount(p.amt*factor,p.unit)):''}</b> <span>${esc(stripQty(line,p))}</span></li>`; }).join('');
  $('#cook').innerHTML=`<div class="cook-top"><button class="cbtn" data-a="cookClose" aria-label="${esc(tr('Close'))}">✕</button>
      <div class="cook-title" data-notr>${esc(r.title)}</div><button class="cbtn" data-a="cookIng">${COOK.showIng? tr('Steps') : '🧾 '+tr('Ingredients')}</button></div>
    <div id="cookTimers" class="cook-timers">${cookTimersHTML()}</div>
    ${COOK.showIng? `<div class="cook-body"><p class="cook-sub">${tr('For')} ${COOK.sv} ${tr(COOK.sv==1?'portion':'portions')}</p><ul class="cook-ing" data-notr>${ings}</ul></div>` : `
    <div class="cook-body" id="cookBody">
      <div class="cook-sub">${tr('Step')} ${i+1} ${tr('of')} ${n}</div>
      <div class="cook-step" data-notr>${esc(txt)}</div>
      ${timers.length? `<div class="cook-tbtns">${timers.map(t=>`<button class="cbtn timer" data-a="cookTimer" data-sec="${t.sec}">⏱ ${esc(fmtDur(t.sec))} ▶</button>`).join('')}</div>`:''}
      ${i+1<n? `<div class="cook-next"><small>${tr('Next')}:</small> <span data-notr>${esc(steps[i+1])}</span></div>` : `<div class="cook-next">🎉 ${tr('Last step — enjoy!')}</div>`}
    </div>`}
    <div class="cook-dots">${steps.map((_,k)=>`<i class="${k===i?'on':k<i?'past':''}"></i>`).join('')}</div>
    <div class="cook-nav"><button class="cbtn big" data-a="cookPrev" ${i===0||COOK.showIng?'disabled':''}>‹ ${tr('Back')}</button>
      ${i+1<n? `<button class="cbtn big primary" data-a="cookNext" ${COOK.showIng?'disabled':''}>${tr('Next')} ›</button>` : `<button class="cbtn big primary" data-a="cookClose">✓ ${tr('Finish')}</button>`}</div>
    ${'wakeLock' in navigator? '' : `<p class="cook-note">${tr('Tip: your screen may still dim on this browser — tap it now and then.')}</p>`}`;
}
(()=>{ let x0=null,y0=0; const el=document.getElementById('cook'); if (!el) return;
  el.addEventListener('touchstart', e=>{ if (e.touches.length!==1 || !COOK || COOK.showIng) { x0=null; return; } x0=e.touches[0].clientX; y0=e.touches[0].clientY; }, {passive:true});
  el.addEventListener('touchend', e=>{ if (x0==null || !COOK) return; const t=e.changedTouches[0]; const dx=t.clientX-x0, dy=t.clientY-y0; x0=null;
    if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5){ const n=(V(S.recipes[COOK.rid]).steps||[]).length; COOK.i=Math.max(0, Math.min(n-1, COOK.i+(dx<0?1:-1))); renderCook(); } }, {passive:true});
})();

/* ============ Ratings ============ */
let RATING={}, RATING_OK=false; const RATINGS={};
function starsHTML(v, size){ const f=Math.round(v*2)/2; let h=''; for (let i=1;i<=5;i++) h+= i<=f? '★' : (i-0.5===f? '⯪' : '☆'); return `<span class="stars" style="font-size:${size||14}px">${h}</span>`; }
async function loadRatingStats(){ try{ const rows=await api.ratingStats(); RATING={}; rows.forEach(x=>RATING[x.recipe_id]={avg:+x.avg_stars, n:+x.n}); RATING_OK=true; if (!UI.sheet) render(); }catch(e){ RATING_OK=false; } }
async function loadRatings(rid){
  try{ const d=await api.listRatings(rid); RATINGS[rid]=d.rows; Object.assign(NAMES, d.names||{});
    const n=d.rows.length; if (n) RATING[rid]={avg:Math.round(d.rows.reduce((a,x)=>a+x.stars,0)/n*10)/10, n}; else delete RATING[rid]; }
  catch(e){ RATINGS[rid]=null; }
  const z=$('#rateZone'); if (z && UI.sheet && UI.sheet.id===rid) z.innerHTML=rateZone(rid);
}
function rateZone(rid){
  const list=RATINGS[rid]; const st=RATING[rid];
  let h=`<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">⭐ ${tr('Ratings')}</h3>${st? `<span class="meta">${starsHTML(st.avg,16)} <b>${st.avg.toFixed(1)}</b> · ${st.n}</span>`:''}</div>`;
  if (list===undefined) return h+`<p class="note">${tr('Loading…')}</p>`;
  if (list===null) return h+`<p class="note">${tr('Ratings aren’t set up yet — the admin needs to run the update.')}</p>`;
  const mine=list.find(x=>x.user_id===ME.id); const sel=UI.rateSel!=null && UI.rateFor===rid? UI.rateSel : (mine? mine.stars : 0);
  h+=`<div class="day mt" style="padding:12px"><div class="meta" style="margin-bottom:4px">${mine? tr('Your rating') : tr('Made it? Rate it')}</div>
    <div class="rate-pick">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=sel?'on':''}" data-a="ratePick" data-id="${esc(rid)}" data-v="${i}" aria-label="${i}">★</button>`).join('')}</div>
    <textarea class="field mt" id="rateNote" maxlength="280" rows="2" placeholder="${esc(tr('A short comment (optional) — e.g. “made it with less salt”'))}">${esc(mine&&mine.comment||'')}</textarea>
    <div class="row mt" style="gap:8px"><button class="btn primary sm" data-a="rateSave" data-id="${esc(rid)}" ${sel?'':'disabled'}>${mine? tr('Update') : tr('Send rating')}</button>${mine? `<button class="btn ghost sm" data-a="rateDel" data-id="${esc(rid)}" data-u="${esc(ME.id)}">${tr('Remove')}</button>`:''}</div></div>`;
  const others=list.filter(x=>x.user_id!==ME.id);
  if (others.length) h+=`<div class="list mt">${others.map(x=>`<div class="gi" style="cursor:default;align-items:flex-start">${avatarHTML(x.user_id,30)}<div class="nm"><span><b data-notr>${esc(NAMES[x.user_id]||tr('A friend'))}</b> ${starsHTML(x.stars,13)}</span>${x.comment? `<small data-notr style="white-space:normal">${esc(x.comment)}</small>`:''}</div>${ME.isAdmin? `<button class="mini" data-a="rateDel" data-id="${esc(rid)}" data-u="${esc(x.user_id)}" title="Remove">🗑</button>`:''}</div>`).join('')}</div>`;
  return h;
}

/* ============ Macro goals ============ */
function goals(){ const g=S.settings.goals||{}; return { kcal:+g.kcal||0, protein:+g.protein||0, carbs:+g.carbs||0, fat:+g.fat||0 }; }
function goalBar(val, goal, unit, label){
  if (!goal) return ''; const pct=val/goal; const cls= pct>1.1? 'over' : pct>=0.9? 'ok' : 'under';
  return `<div class="gbar ${cls}"><div class="gbar-t"><span>${label}</span><b>${Math.round(val).toLocaleString()} / ${goal.toLocaleString()}${unit}</b></div><div class="gbar-b"><i style="width:${Math.min(100,Math.round(pct*100))}%"></i></div></div>`;
}
const SLOT_SHARE={Breakfast:0.25, Lunch:0.35, Dinner:0.3, Snack:0.1};
function goalFit(r, slot, slots){
  const g=goals(); const m=r.macros; if (!g.kcal && !g.protein) return 1; if (!m || !m.cal) return 0.6;
  const tot=slots.reduce((a,s)=>a+(SLOT_SHARE[s]||0.25),0)||1; const share=(SLOT_SHARE[slot]||0.25)/tot;
  let w=1;
  if (g.kcal){ const target=g.kcal*share; const d=(m.cal-target)/(0.35*target); w*=0.25+1.75*Math.exp(-d*d); }
  if (g.protein){ const target=g.protein*share; const d=(m.p-target)/(0.5*target); w*=0.5+1.0*Math.exp(-d*d); }
  return w;
}

function sheetGoals(){
  const g=goals();
  openSheet(`<h2>🎯 ${tr('Daily macro goals')}</h2><p class="sub">${tr('Per person, per day. The plan shows a bar for each day — green when you’re within 10% — and auto-plan picks recipes that fit.')}</p>
    <form data-f="saveGoals"><div class="grid2">
      <div><label class="lb">${tr('Calories')} (kcal)</label><input class="field" name="kcal" type="number" min="0" max="10000" inputmode="numeric" value="${g.kcal||''}" placeholder="2000"></div>
      <div><label class="lb">${tr('Protein')} (g)</label><input class="field" name="protein" type="number" min="0" max="600" inputmode="numeric" value="${g.protein||''}" placeholder="150"></div>
      <div><label class="lb">${tr('Carbs')} (g)</label><input class="field" name="carbs" type="number" min="0" max="1500" inputmode="numeric" value="${g.carbs||''}"></div>
      <div><label class="lb">${tr('Fat')} (g)</label><input class="field" name="fat" type="number" min="0" max="600" inputmode="numeric" value="${g.fat||''}"></div></div>
    <p class="note">${tr('Leave a box empty to not track it. Not sure what to aim for? A doctor or nutritionist can help you set them.')}</p>
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Save goals')}</button></div></form>`, {kind:'goals'});
}
/* ============ Week templates ============ */
function templates(){ if (!Array.isArray(S.settings.templates)) S.settings.templates=[]; return S.settings.templates; }
function sheetSaveTemplate(){
  openSheet(`<h2>💾 ${tr('Save this week as a template')}</h2><p class="sub">${tr('Reuse it later in any week with one tap.')}</p>
    <form data-f="saveTpl"><input class="field mt" name="name" maxlength="40" required placeholder="${esc(tr('e.g. High-protein week'))}">
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Save template')}</button></div></form>`, {kind:'saveTpl'});
}
function sheetTemplates(){
  const T=templates();
  let h=`<h2>📋 ${tr('Week templates')}</h2><p class="sub">${tr('Put a saved week into')} <b>${esc(tr(relWeek(UI.week)))}</b> (${esc(weekLabel(UI.week))}).</p>`;
  if (!T.length) h+=`<div class="empty"><div class="e">📋</div><p>${tr('No templates yet. Plan a week you like, then tap “Save as template” on the Plan page.')}</p></div>`;
  else h+=`<div class="list">${T.map(t=>{ const es=t.days.flat(); const meals=es.filter(e=>!e.batch).length; const names=[...new Set(es.map(e=>S.recipes[e.rid]? V(S.recipes[e.rid]).title : null).filter(Boolean))];
    return `<div class="gi" style="cursor:default;align-items:flex-start;flex-direction:column;gap:6px"><div class="row" style="justify-content:space-between;width:100%"><b data-notr>${esc(t.name)}</b><small class="meta">${meals} ${tr('meals')}</small></div>
      <small class="meta" data-notr style="white-space:normal">${esc(names.slice(0,5).join(' · '))}${names.length>5?' …':''}</small>
      <div class="row wrap" style="gap:6px"><button class="btn primary sm" data-a="tplUse" data-id="${esc(t.id)}" data-m="replace">${tr('Use (replace week)')}</button><button class="btn sm" data-a="tplUse" data-id="${esc(t.id)}" data-m="add">${tr('Add to week')}</button><button class="btn ghost sm" data-a="tplDel" data-id="${esc(t.id)}">🗑</button></div></div>`; }).join('')}</div>`;
  openSheet(h, {kind:'templates'});
}
function applyTemplate(t, mode){
  const week=getWeek(UI.week,true); if (mode==='replace') week.days=week.days.map(()=>[]);
  const map={}; let n=0, skipped=0;
  t.days.forEach((l,d)=>l.forEach(e=>{ if (e.batch) map[e.id]=uid('e'); }));
  t.days.forEach((l,d)=>l.forEach(e=>{ if (!S.recipes[e.rid]){ skipped++; return; } const x={...e, id: e.batch? map[e.id] : uid('e')}; if (e.of) x.of=map[e.of]; delete x.auto; week.days[d].push(x); if (!e.batch) n++; }));
  persist('plan'); closeSheet(); toast(`📋 ${n} ${tr('meals added')}${skipped? ' · '+skipped+' '+tr('skipped (recipe deleted)'):''}`);
}

/* ============ Help & tips ============ */
// Each block: [pt, en]. Shortcut links can be set by the admin in config.js:
// shortcutLinks: { compras: 'https://www.icloud.com/shortcuts/…', health: 'https://www.icloud.com/shortcuts/…' }
const L2=(pt,en)=> LANG==='pt'? pt : en;
function isStandalone(){ return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone===true; }
function helpSteps(list){ return `<ol class="hsteps">${list.map(x=>`<li>${x}</li>`).join('')}</ol>`; }
function helpErrors(rows){ return `<div class="herr">${rows.map(([p,f])=>`<div><b>${p}</b><span>${f}</span></div>`).join('')}</div>`; }
function shortcutGet(which){
  const link=((CFG.shortcutLinks||{})[which])||'';
  const name= which==='health'? 'Prep Health' : 'Prep Compras';
  return `<div class="hget">${link? `<a class="btn primary sm" href="${esc(safeUrl(link))}" target="_blank" rel="noopener">⬇️ ${L2('Adicionar o atalho','Add the shortcut')} “${name}”</a>`
      : `<button class="btn primary sm" data-a="askShortcut" data-v="${which}">📩 ${L2('Pedir o atalho ao admin','Ask the admin for the shortcut')}</button>`}
    <span class="meta">${L2('ou cria-o à mão (passos em baixo).','or build it by hand (steps below).')}</span></div>`;
}
function helpSections(){
  const ios=isIOS();
  return [
  { id:'home', icon:'📱', title:L2('Pôr o Prep no ecrã principal','Add Prep to your home screen'), body:`
    <p>${L2('O Prep fica com ícone e abre em ecrã inteiro, como uma app. Não é preciso instalar nada.','Prep gets an icon and opens full screen, like an app. Nothing to install.')}</p>
    <h4>iPhone / iPad</h4>${helpSteps([
      L2('Abre o Prep no <b>Safari</b> (não dentro do WhatsApp ou do Instagram).','Open Prep in <b>Safari</b> (not inside WhatsApp or Instagram).'),
      L2('Toca em <b>Partilhar</b> (quadrado com seta). Nas versões mais recentes do iOS, toca primeiro em <b>⋯</b> no fundo do ecrã.','Tap <b>Share</b> (square with an arrow). On newer iOS, tap <b>⋯</b> at the bottom first.'),
      L2('Escolhe <b>Adicionar ao ecrã principal</b> e depois <b>Adicionar</b>.','Choose <b>Add to Home Screen</b>, then <b>Add</b>.')])}
    <h4>Android</h4>${helpSteps([
      L2('Abre o Prep no <b>Chrome</b>.','Open Prep in <b>Chrome</b>.'),
      L2('Toca em <b>⋮</b> (canto superior direito).','Tap <b>⋮</b> (top right).'),
      L2('Escolhe <b>Adicionar ao ecrã principal</b> ou <b>Instalar app</b>.','Choose <b>Add to Home screen</b> or <b>Install app</b>.')])}
    ${helpErrors([
      [L2('Não aparece “Adicionar ao ecrã principal”','“Add to Home Screen” isn’t there'), L2('Estás num browser dentro de outra app. Abre o link no Safari (iPhone) ou no Chrome (Android).','You’re in a browser inside another app. Open the link in Safari (iPhone) or Chrome (Android).')],
      [L2('Pede para entrar outra vez','It asks me to sign in again'), L2('A app do ecrã principal guarda a sessão à parte do browser. Entra uma vez e fica guardado.','The home-screen app keeps its own sign-in. Sign in once and it stays.')]])}` },
  { id:'compras', icon:'✅', title:L2('Atalho “Prep Compras” (lista nos Lembretes)','“Prep Compras” shortcut (list in Reminders)'), body:`
    <p>${L2('Só no iPhone. Faz o botão <b>✅ Lembretes</b> da lista de compras pôr cada produto como um lembrete na lista <b>Compras</b>. Um site não pode escrever nos Lembretes diretamente, por isso usa um atalho da app Atalhos.','iPhone only. Makes the grocery list’s <b>✅ Reminders</b> button put each item in the <b>Compras</b> list of the Reminders app. A website can’t write to Reminders directly, so it uses a Shortcuts shortcut.')}</p>
    ${shortcutGet('compras')}
    <h4>${L2('Antes de tudo','First')}</h4>${helpSteps([L2('Na app <b>Lembretes</b>, cria uma lista chamada <b>Compras</b> (Adicionar lista).','In the <b>Reminders</b> app, create a list called <b>Compras</b> (Add List).')])}
    <h4>${L2('Criar à mão (app Atalhos)','Build it by hand (Shortcuts app)')}</h4>${helpSteps([
      L2('Toca em <b>+</b>, depois no nome em cima → <b>Mudar o nome</b> → escreve <b>Prep Compras</b>.','Tap <b>+</b>, then the name at the top → <b>Rename</b> → type <b>Prep Compras</b>.'),
      L2('Adiciona <b>Dividir texto</b> (Split Text): Dividir <b>Entrada do atalho</b> por <b>Novas linhas</b>.','Add <b>Split Text</b>: Split <b>Shortcut Input</b> by <b>New Lines</b>.'),
      L2('Adiciona <b>Repetir com cada</b> (Repeat with Each): em <b>Texto dividido</b>.','Add <b>Repeat with Each</b>: in <b>Split Text</b>.'),
      L2('Adiciona <b>Adicionar novo lembrete</b> (Add New Reminder) e arrasta-o para <b>dentro</b> do Repetir (entre “Repetir” e “Parar repetição”).','Add <b>Add New Reminder</b> and drag it <b>inside</b> the Repeat (between “Repeat” and “End Repeat”).'),
      L2('Nessa ação, escolhe só a variável <b>Repetir elemento</b> e a lista <b>Compras</b>.','In that action, pick only the <b>Repeat Item</b> variable and the <b>Compras</b> list.'),
      L2('Toca em <b>OK</b>. No Prep: Compras → <b>✅ Lembretes</b> → <b>Abrir</b> → <b>Permitir</b>.','Tap <b>Done</b>. In Prep: Groceries → <b>✅ Reminders</b> → <b>Open</b> → <b>Allow</b>.')])}
    <h4>${L2('Erros comuns','Common problems')}</h4>${helpErrors([
      [L2('Não acontece nada ao tocar em ✅ Lembretes','Nothing happens when I tap ✅ Reminders'), L2('Abre o Prep no Safari ou pela app do ecrã principal — dentro do WhatsApp/Instagram não funciona.','Open Prep in Safari or from the home-screen app — it doesn’t work inside WhatsApp/Instagram.')],
      [L2('“Já não falta comprar nada”','“Nothing left to buy”'), L2('A lista da semana está vazia ou tudo está marcado. Planeia refeições ou desmarca produtos.','This week’s list is empty or everything is ticked. Plan meals or untick items.')],
      [L2('“Atalho não encontrado”','“Shortcut not found”'), L2('O nome tem de ser exatamente <b>Prep Compras</b> (ou o que puseres em Definições → Nome do atalho dos Lembretes).','The name must be exactly <b>Prep Compras</b> (or what you set in Settings → Reminders shortcut name).')],
      [L2('Corre mas não aparece nada nos Lembretes','It runs but nothing shows in Reminders'), L2('Definições do iPhone → Privacidade e segurança → <b>Lembretes</b> → <b>Atalhos</b> → <b>Acesso total</b>. Confirma também que a ação escolhe a lista <b>Compras</b>.','iPhone Settings → Privacy & Security → <b>Reminders</b> → <b>Shortcuts</b> → <b>Full Access</b>. Also check the action uses the <b>Compras</b> list.')],
      [L2('Só aparece um lembrete, ou lembretes com uma linha em branco','Only one reminder, or reminders with a blank line'), L2('A ação “Adicionar novo lembrete” tem de estar dentro do Repetir, e o campo só deve ter a bolha <b>Repetir elemento</b>.','“Add New Reminder” must be inside the Repeat, and its field should hold only the <b>Repeat Item</b> bubble.')],
      [L2('Continua sem funcionar','Still not working'), L2('Apaga o atalho e cria-o de novo — resolve a maior parte dos casos. Ou pede-o ao admin.','Delete the shortcut and build it again — that fixes most cases. Or ask the admin for it.')]])}` },
  { id:'health', icon:'❤️', title:L2('Atalho “Prep Health” (macros na app Saúde)','“Prep Health” shortcut (macros in the Health app)'), body:`
    <p>${L2('Só no iPhone. No Plano, <b>❤️ Apple Health</b> → <b>Registar</b> passa as calorias, a proteína, os hidratos e a gordura desse dia para a app Saúde (uma porção de cada refeição).','iPhone only. In the Plan, <b>❤️ Apple Health</b> → <b>Log</b> sends that day’s calories, protein, carbs and fat to the Health app (one serving of each meal).')}</p>
    ${shortcutGet('health')}
    <h4>${L2('Criar à mão (app Atalhos)','Build it by hand (Shortcuts app)')}</h4>${helpSteps([
      L2('Toca em <b>+</b> e muda o nome para <b>Prep Health</b>.','Tap <b>+</b> and rename it <b>Prep Health</b>.'),
      L2('Adiciona <b>Obter dicionário de entrada</b> (Get Dictionary from Input): de <b>Entrada do atalho</b>.','Add <b>Get Dictionary from Input</b>: from <b>Shortcut Input</b>.'),
      L2('Adiciona <b>Obter valor do dicionário</b> (Get Dictionary Value): chave <b>kcal</b>, em <b>Dicionário</b>.','Add <b>Get Dictionary Value</b>: key <b>kcal</b>, in <b>Dictionary</b>.'),
      L2('Adiciona <b>Registar amostra de Saúde</b> (Log Health Sample): Tipo <b>Energia alimentar</b>, Valor = <b>Valor do dicionário</b>, Data vazia.','Add <b>Log Health Sample</b>: Type <b>Dietary Energy</b>, Value = <b>Dictionary Value</b>, Date empty.'),
      L2('Repete os passos 3–4 para <b>protein</b> → Proteína, <b>carbs</b> → Hidratos de carbono e <b>fat</b> → Gordura total (em g). Em cada “Obter valor”, o último campo tem de dizer <b>Dicionário</b>.','Repeat steps 3–4 for <b>protein</b> → Protein, <b>carbs</b> → Carbohydrates and <b>fat</b> → Total Fat (in g). In each “Get Value”, the last field must say <b>Dictionary</b>.'),
      L2('No Prep: Plano → <b>❤️ Apple Health</b> → <b>Registar</b> → <b>Abrir</b> → ativa os 4 tipos → <b>Permitir</b>.','In Prep: Plan → <b>❤️ Apple Health</b> → <b>Log</b> → <b>Open</b> → turn on all 4 types → <b>Allow</b>.')])}
    <h4>${L2('Erros comuns','Common problems')}</h4>${helpErrors([
      [L2('“O acesso da aplicação Saúde a … está desativado”','“Health access to … is turned off”'), L2('App <b>Saúde</b> → a tua foto (canto superior direito) → <b>Privacidade</b> → <b>Apps</b> → <b>Atalhos</b> → <b>Ativar todas</b>.','<b>Health</b> app → your photo (top right) → <b>Privacy</b> → <b>Apps</b> → <b>Shortcuts</b> → <b>Turn On All</b>.')],
      [L2('“Não foi possível converter de Número para Dicionário”','“Couldn’t convert from Number to Dictionary”'), L2('Num dos “Obter valor do dicionário”, o último campo diz “Valor do dicionário”. Toca nele e escolhe <b>Dicionário</b> (o da primeira ação).','One “Get Dictionary Value” reads from “Dictionary Value”. Tap it and pick <b>Dictionary</b> (from the first action).')],
      [L2('A ação “Registar amostra” não tem o campo Valor','“Log Health Sample” has no Value field'), L2('Muda o Tipo para outro e volta ao certo, ou apaga a ação e adiciona-a de novo.','Change the Type to another and back, or delete the action and add it again.')],
      [L2('Registou a meio e parou, ou registei duas vezes','It stopped halfway, or I logged twice'), L2('Saúde → Explorar → Nutrição → (Energia alimentar, Proteína…) → <b>Mostrar todos os dados</b> → desliza para apagar o registo a mais. Regista cada dia só uma vez.','Health → Browse → Nutrition → (Dietary Energy, Protein…) → <b>Show All Data</b> → swipe to delete the extra entry. Log each day only once.')],
      [L2('Não acontece nada / “Atalho não encontrado”','Nothing happens / “Shortcut not found”'), L2('Abre o Prep no Safari ou pela app do ecrã principal, e confirma que o atalho se chama exatamente <b>Prep Health</b>.','Open Prep in Safari or from the home-screen app, and check the shortcut is called exactly <b>Prep Health</b>.')],
      [L2('Continua sem funcionar','Still not working'), L2('Apaga o atalho e cria-o de novo, ou pede-o ao admin.','Delete the shortcut and build it again, or ask the admin for it.')]])}` },
  ];
}
function sheetHelp(open){
  const secs=helpSections();
  openSheet(`<h2>❓ ${L2('Ajuda e dicas','Help & tips')}</h2>
    <p class="sub">${L2('Toca num tema para ver os passos. Se algo não funcionar, usa <b>💬 Contactar</b> e envia um screenshot.','Tap a topic to see the steps. If something doesn’t work, use <b>💬 Contact us</b> and send a screenshot.')}</p>
    <div class="help" data-notr>${secs.map(x=>`<details id="help-${x.id}" ${open===x.id?'open':''}><summary>${x.icon} ${x.title}</summary><div class="hbody">${x.body}</div></details>`).join('')}</div>
    <div class="row mt" style="justify-content:center"><button class="btn sm" data-a="contact">💬 ${tr('Contact us')}</button></div>`, {kind:'help'});
  if (open) setTimeout(()=>{ const d=$('#help-'+open); if (d) d.scrollIntoView({block:'start'}); }, 60);
}

/* ============ What's new ============ */
// Newest first. Add an entry with every release that brings something people should know about.
// id = release date (YYYY-MM-DD, plus a letter if there are two in one day). Everyone sees each entry once.
const WHATS_NEW=[
  { id:'2026-11-28d', items:[
    ['❓','Ajuda e dicas (Definições → ❓): como pôr o Prep no ecrã principal e como configurar os atalhos dos Lembretes e do Apple Health, com os erros mais comuns e como os resolver. Também podes pedir os atalhos ao admin.','Help & tips (Settings → ❓): how to add Prep to your home screen and set up the Reminders and Apple Health shortcuts, with the most common errors and how to fix them. You can also ask the admin for the shortcuts.'],
  ]},
  { id:'2026-11-28c', items:[
    ['👩‍🍳','Modo cozinhar: os passos em letra grande, um de cada vez, com temporizadores (“⏱ 20 min ▶”) e o ecrã sempre ligado. Abre uma receita e toca em Modo cozinhar.','Cook mode: big steps, one at a time, with timers (“⏱ 20 min ▶”) and the screen kept on. Open a recipe and tap Cook mode.'],
    ['⭐','Avalia as receitas com estrelas e um comentário curto, e vê o que os outros acharam.','Rate recipes with stars and a short comment, and see what others thought.'],
    ['⏰','Em casa: junta a validade aos ingredientes. O Prep avisa o que está a acabar e sugere receitas para o usares.','At home: add use-by dates. Prep warns you what is running out and suggests recipes to use it.'],
    ['🎯','Metas de macros: define as calorias e a proteína por dia e vê uma barra em cada dia do plano. O plano automático tenta chegar lá.','Macro goals: set daily calories and protein and see a bar on each day of the plan. Auto-plan aims for them.'],
    ['📋','Semanas modelo: guarda uma semana que correu bem e reutiliza-a com um toque.','Week templates: save a week that worked and reuse it with one tap.'],
  ]},
  { id:'2026-11-28b', items:[
    ['🔍','A pesquisa tem um ✕ para apagar tudo de uma vez.','Search has an ✕ to clear it in one tap.'],
    ['🟡','Ao planear uma receita, as refeições que já tens nessa semana aparecem marcadas na grelha.','When you plan a recipe, meals you already have that week are marked in the grid.'],
    ['👇','Fecha qualquer janela deslizando para baixo, com o ✕ ou com o botão Voltar do telemóvel — e a página de trás já não se mexe.','Close any window by swiping down, with the ✕ or with your phone’s Back button — and the page behind no longer scrolls.'],
  ]},
  { id:'2026-11-28', items:[
    ['💬','Contactar: envia dúvidas, sugestões, erros ou ideias ao admin, com screenshot, e vê a resposta aqui mesmo (Definições → Contactar).','Contact us: send questions, suggestions, bugs or ideas to the admin, with a screenshot, and see the reply right here (Settings → Contact us).'],
    ['🔑','Entra com Google ou com password, além do código por email.','Sign in with Google or a password, as well as an email code.'],
    ['🎟️','O Prep é só por convite: cada pessoa pode convidar 2 amigos (Definições → Convidar amigos).','Prep is invite-only: everyone can invite 2 friends (Settings → Invite friends).'],
    ['🙂','Perfil com país, cidade e foto.','Profiles with country, city and photo.'],
    ['🔥','Receitas populares: vê quantas pessoas fizeram cada receita e filtra pelas mais feitas.','Popular recipes: see how many people made each recipe and filter by the most made.'],
    ['📖','Um só livro de receitas para todos. Partilha as tuas (o admin aprova) e junta fotos de como te saíram.','One recipe book for everyone. Share yours (the admin approves) and add photos of how they turned out.'],
    ['🏠','Em casa: lista o frigorífico, a despensa e o congelador e descobre o que podes cozinhar, ou cria uma receita com IA.','At home: list your fridge, pantry and freezer and find out what you can cook, or create a recipe with AI.'],
    ['🛒','Lista de compras: manda para os Lembretes do iPhone ou imprime.','Grocery list: send it to iPhone Reminders or print it.'],
    ['📅','Planeia qualquer semana e repete uma receita várias semanas seguidas.','Plan any week and repeat a recipe for several weeks in a row.'],
    ['❤️','Põe as refeições no calendário e regista os macros no Apple Health.','Put your meals in your calendar and log macros in Apple Health.'],
  ]},
];
function newsUnseen(){ const seen=S.settings.newsSeen||''; return WHATS_NEW.filter(n=>n.id>seen); }
function markNewsSeen(){ if (!WHATS_NEW.length) return; S.settings.newsSeen=WHATS_NEW[0].id; persist('settings'); }
function sheetNews(all){
  const list=all? WHATS_NEW : newsUnseen(); if (!list.length) return;
  const fmt=id=>{ const d=parseYmd(id.slice(0,10)); return d.toLocaleDateString(LANG==='pt'?'pt-PT':'en-US',{day:'numeric',month:'long',year:'numeric'}); };
  openSheet(`<h2>✨ ${tr('What’s new in Prep')}</h2>
    ${list.map(n=>`<p class="meta" style="margin:14px 0 6px">${esc(fmt(n.id))}</p>
      <div class="list">${n.items.map(([e,pt,en])=>`<div class="gi" style="cursor:default;align-items:flex-start"><div class="em" style="font-size:22px">${e}</div><div class="nm" data-notr><span style="white-space:normal;font-weight:500">${esc(LANG==='pt'? pt : en)}</span></div></div>`).join('')}</div>`).join('')}
    <div class="row mt"><button class="btn primary block" data-a="newsOk">${tr('Got it — let’s go!')}</button></div>`, {kind:'news'});
  if (!all) markNewsSeen();
}
function maybeNews(){
  if (!ME.id || !newsUnseen().length) return;
  // brand-new accounts start from today's version instead of reading the whole history
  if (!S.settings.newsSeen && UI.freshAccount){ markNewsSeen(); return; }
  if (UI.sheet){ UI.newsPending=true; return; }
  sheetNews(false);
}

/* ============ Actions ============ */
function setChecked(key, val){
  const wk=UI.week; const c=S.grocery.checked[wk]||(S.grocery.checked[wk]={});
  if (val) c[key]=true; else delete c[key];
  persist('grocery');
}
function weightedPick(pool, weights){
  const tot=weights.reduce((a,b)=>a+b,0); let x=Math.random()*tot;
  for (let i=0;i<pool.length;i++){ x-=weights[i]; if (x<=0) return pool[i]; }
  return pool[pool.length-1];
}
function scoreFor(r, usedTags, prevIds){
  let x=1; if (isFav(r)) x*=2.5; if (prevIds.has(r.id)) x*=0.3;
  const ov=(r.tags||[]).filter(t=>usedTags.has(t)).length; x*=Math.pow(0.6,ov); return x;
}
function prevWeekIds(){ const pw=getWeek(addDays(UI.week,-7),false); return new Set(pw.days.flat().map(e=>e.rid)); }
function readAutoChecks(){ const k=$('#autoKeep'), p=$('#autoPrep2'); if (k) UI.auto.keep=k.checked; if (p) UI.auto.prep2=p.checked; }
function runAuto(){
  const o=UI.auto; const all=allRecipes();
  if (!all.length) return;
  if (!o.days.length || !o.slots.length){ toast('Pick at least one day.'); return; }
  const week=getWeek(UI.week,true);
  const days=[...o.days].sort((a,b)=>a-b);
  if (!o.keep){
    days.forEach(d=>{ week.days[d]=week.days[d].filter(e=>!o.slots.includes(e.slot||'Dinner')); });
    const live=new Set(week.days.flat().map(e=>e.of).filter(Boolean));
    week.days=week.days.map(l=>l.filter(e=>!e.batch || live.has(e.id) || !e.auto));
  }
  const prev=prevWeekIds(); const usedTags=new Set(); const chosenAll=new Set(); let planned=0; const missing=[];
  const mid=3;  // second prep day = 4th day of the week
  const groups=[{k:'breakfast', slots:['Breakfast']}, {k:'main', slots:['Lunch','Dinner']}, {k:'snack', slots:['Snack']}];
  for (const g of groups){
    const slots=g.slots.filter(x=>o.slots.includes(x)); if (!slots.length) continue;
    const cells=[]; for (const di of days) for (const sl of slots){ if (o.keep && week.days[di].some(e=>!e.batch && (e.slot||'Dinner')===sl)) continue; cells.push({di, s:sl}); }
    if (!cells.length) continue;
    const pool=all.filter(r=>fitsSlot(r, slots[0]));
    if (!pool.length){ missing.push(tr(slots[0]==='Breakfast'?'Breakfast':slots[0]==='Snack'?'Snack':'Lunch/Dinner')); continue; }
    const periods = (o.batch && o.prep2)? [cells.filter(c=>c.di<mid), cells.filter(c=>c.di>=mid)].filter(p=>p.length) : [cells];
    let K=Math.max(1, o.variety[g.k]||1);
    periods.forEach((cellsP, pi)=>{
      // recipes for this period: split the variety between periods
      const kP=Math.max(1, Math.min(cellsP.length, periods.length===1? K : (pi===0? Math.ceil(K/2) : Math.max(1, K-Math.ceil(K/2)))));
      const picks=[];
      for (let i=0;i<kP;i++){
        let cand=pool.filter(r=>!picks.includes(r) && !chosenAll.has(r.id)); if (!cand.length) cand=pool.filter(r=>!picks.includes(r)); if (!cand.length) cand=pool;
        const r=weightedPick(cand, cand.map(x=>scoreFor(x,usedTags,prev)*goalFit(x, slots[0], o.slots))); picks.push(r); chosenAll.add(r.id); (r.tags||[]).forEach(t=>usedTags.add(t));
      }
      // alternate recipes meal by meal (lunch A, dinner B, lunch A…)
      const byRecipe=picks.map(()=>[]); cellsP.forEach((c,j)=>byRecipe[j%picks.length].push(c));
      picks.forEach((r,ri)=>{
        const mine=byRecipe[ri]; if (!mine.length) return;
        if (o.batch){
          const cookDay = (o.prep2 && pi===1)? mid : 0;
          const cookId=uid('e');
          week.days[cookDay].push({id:cookId, rid:r.id, batch:true, auto:true, slot:'Prep', servings:mine.length*o.servings});
          mine.forEach(c=>week.days[c.di].push({id:uid('e'), rid:r.id, slot:c.s, servings:o.servings, leftover:true, of:cookId}));
        } else mine.forEach(c=>week.days[c.di].push({id:uid('e'), rid:r.id, slot:c.s, servings:o.servings}));
        planned+=mine.length;
      });
    });
  }
  Object.assign(S.settings,{autoDays7:o.days, autoSlots:o.slots, servings:o.servings, autoBatch:o.batch, autoPrep2:o.prep2, autoKeep:o.keep, autoVariety:o.variety});
  persist('plan'); persist('settings');
  closeSheet();
  if (missing.length) toast(`${tr('No recipes yet for')}: ${missing.join(', ')}`);
  else { const G=goals(); let msg=`Planned ${planned} meal${planned===1?'':'s'} 🎉`;
    if (G.kcal){ const ds=days.map(d=>dayTotals(UI.week,d)).filter(t=>t.kcal); if (ds.length){ const avg=Math.round(ds.reduce((a,t)=>a+t.kcal,0)/ds.length); msg+=` · ≈ ${avg.toLocaleString()} / ${G.kcal.toLocaleString()} kcal ${tr('a day')}`; } }
    toast(msg); }
}
function swapEntry(di,id){
  const week=getWeek(UI.week,true); const e=week.days[di].find(x=>x.id===id); if (!e) return;
  const recipes=allRecipes(); if (recipes.length<2){ toast('Add more recipes to swap.'); return; }
  const root = e.leftover? week.days.flat().find(x=>x.id===e.of) || e : e;
  const inWeek=new Set(week.days.flat().map(x=>x.rid));
  const sameType=recipes.filter(r=>fitsSlot(r, root.slot||'Dinner'));
  const base=sameType.filter(r=>r.id!==root.rid).length? sameType : recipes;
  let pool=base.filter(r=>r.id!==root.rid && !inWeek.has(r.id)); if (!pool.length) pool=base.filter(r=>r.id!==root.rid);
  const r=weightedPick(pool, pool.map(x=>scoreFor(x,new Set(),prevWeekIds())));
  week.days.forEach(list=>list.forEach(x=>{ if (x.id===root.id || x.of===root.id) x.rid=r.id; }));
  persist('plan');
  if (UI.sheet && UI.sheet.kind==='entry') sheetEntry(di,id); else render();
  toast('Swapped for '+V(r).title);
}
function addEntries(days, rid, slot, servings, wk){
  const week=getWeek(wk||UI.week,true);
  days.forEach(d=>week.days[d].push({id:uid('e'), rid, slot, servings}));
  persist('plan');
}
async function saveRecipeFromForm(form){
  const fd=new FormData(form);
  const title=String(fd.get('title')||'').trim(); if (!title){ toast('Give it a title'); return; }
  const btn=form.querySelector('button[type=submit]'); if (btn){ btn.disabled=true; btn.textContent='Saving…'; }
  const id=String(fd.get('id')||'') || uid('r-');
  const old=S.recipes[id]||{};
  const lines=k=>String(fd.get(k)||'').split('\n').map(x=>x.trim()).filter(Boolean);
  let photo=old.photo||'';
  const ep=UI.editPhoto;
  try{
    if (ep && ep.blob){ photo=await api.uploadPhoto(ME.id, ep.blob); }
    else if (ep && ep.url){ photo=ep.url; }
    else photo='';
  }catch(e){ toast('Couldn’t upload the photo — saved without it.'); photo=old.photo||''; }
  if (old.photo && old.photo!==photo && isOurPhoto(old.photo) && old.photo.includes('/'+ME.id+'/')) api.deletePhoto(old.photo).catch(()=>{});
  const r={ id, title, emoji:String(fd.get('emoji')||'').trim(), servings:Math.max(1,parseInt(fd.get('servings'))||4),
    meal: (()=>{ const m=String(fd.get('meal')||'').split(',').filter(Boolean); return m.length? m : mealTypes({tags:String(fd.get('tags')||'').split(','), title}); })(),
    time: parseInt(fd.get('time'))||'', tags:String(fd.get('tags')||'').split(',').map(t=>t.trim().toLowerCase()).filter(Boolean),
    ingredients:lines('ingredients'), steps:lines('steps').map(s=>s.replace(/^(step\s*)?\d+[.):]\s*/i,'')), notes:String(fd.get('notes')||'').trim(),
    source:String(fd.get('source')||'').trim(), fav:!!old.fav, created:old.created||Date.now(), photo };
  if (old.from) r.from=old.from;
  if (old.macros) r.macros=old.macros;
  if (old.tr) r.tr=old.tr; if (old.lang) r.lang=old.lang;
  r.owner = old.owner || ME.id;
  const sig=x=>JSON.stringify([x.title,x.emoji,x.servings,x.time,x.meal,x.tags,x.ingredients,x.steps,x.notes,x.source,x.photo]);
  const changed = !old.id || sig(old)!==sig(r);
  let sent=false;
  if (r.owner!==ME.id) r.status = old.status;                       // admin fixing someone else's recipe
  else if (ME.isAdmin) r.status='public';
  else if (!fd.get('share')) r.status='private';
  else if (old.status==='public' && !changed) r.status='public';
  else { r.status='pending'; sent = changed || old.status!=='pending'; }
  if (r.tr && changed) delete r.tr;
  const row=r.owner!==ME.id && REVIEW.recipes.find(x=>x.id===id);
  if (row){ // admin fixed a recipe that's waiting for approval
    delete S.recipes[id];
    try{ await api.saveRecipe(r, ME.id); row.data=recipeData(r); toast(tr('Saved — now approve it')); }catch(e){ toast(tr('Couldn’t do that — try again.')); }
    sheetReviewRecipe(id); return;
  }
  S.recipes[id]=r; persist(id);
  if (sent) notifyAdmin('recipe', title);
  sheetRecipe(id); toast(sent? tr('Sent to the admin for approval') : 'Saved');
  if (AI_ON && r.ingredients.length && (!old.macros || old.macros.sig!==macroSig(r))) estimateMacros(id, true);
}
function recipeText(r){
  r=V(r);
  return `${r.title}\nServes ${r.servings}${r.time? ' · '+r.time+' min':''}\n\nIngredients\n${(r.ingredients||[]).map(i=>'- '+i).join('\n')}\n\nSteps\n${(r.steps||[]).map((s,i)=>(i+1)+'. '+s).join('\n')}${r.notes? '\n\nNotes\n'+r.notes:''}${r.source? '\n\nSource: '+r.source:''}`;
}
async function copyText(t, label){
  try{ await navigator.clipboard.writeText(t); toast(label||'Copied'); }
  catch(e){
    openSheet(`<h2>Copy this</h2><p class="sub">Select all and copy.</p><textarea class="field mt" id="copyBox" rows="14" readonly>${esc(t)}</textarea>`, {kind:'copy'});
    const b=$('#copyBox'); b.focus(); b.select();
  }
}
function groceryText(){
  const {list}=buildGrocery(UI.week); const checked=S.grocery.checked[UI.week]||{}; const extras=S.grocery.extras[UI.week]||[];
  let out=`${tr('Groceries')} · ${weekLabel(UI.week)}\n`;
  for (const [aisle] of AISLES){
    const items=list.filter(i=>!i.staple && i.aisle===aisle && !checked[i.key]); if (!items.length) continue;
    out+=`\n${tr(aisle)}\n`+items.map(i=>`☐ ${i.name}${i.qty? ' — '+i.qty:''}`).join('\n')+'\n';
  }
  const ex=extras.filter(x=>!checked['x:'+x.id]); if (ex.length) out+=`\nExtras\n`+ex.map(x=>'☐ '+x.text).join('\n')+'\n';
  return out.trim();
}

// One line per item, for the Reminders shortcut (skips what you have and what's ticked)
function remindersLines(){
  const {list}=buildGrocery(UI.week); const checked=S.grocery.checked[UI.week]||{}; const extras=S.grocery.extras[UI.week]||[];
  const out=[];
  for (const [aisle] of AISLES) list.filter(i=>!i.staple && !i.home && i.aisle===aisle && !checked[i.key]).forEach(i=>out.push(`${i.name}${i.qty? ' — '+i.qty:''}`));
  extras.filter(x=>!checked['x:'+x.id]).forEach(x=>out.push(x.text));
  return out;
}
function sendToReminders(){
  const lines=remindersLines(); if (!lines.length){ toast(tr('Nothing left to buy')); return; }
  const name=S.settings.remShortcut||'Prep Compras';
  location.href=`shortcuts://run-shortcut?name=${encodeURIComponent(name)}&input=text&text=${encodeURIComponent(lines.join('\n'))}`;
}
// Printable list: everything, including staples and what you may have at home
function printGrocery(){
  const {meals, list}=buildGrocery(UI.week); const extras=S.grocery.extras[UI.week]||[];
  const item=i=>`<li><span class="bx"></span><span class="n">${esc(i.name)}</span><span class="q">${esc(i.qty||'')}</span></li>`;
  let h=`<h1>🛒 ${esc(tr('Groceries'))}</h1><p class="w">${esc(tr(relWeek(UI.week)))} · ${esc(weekLabel(UI.week))}</p>`;
  h+='<div class="cols">';
  for (const [aisle,emo] of AISLES){
    const items=list.filter(i=>!i.staple && !i.home && i.aisle===aisle).sort((a,b)=>a.name.localeCompare(b.name)); if (!items.length) continue;
    h+=`<section><h2>${emo} ${esc(tr(aisle))}</h2><ul>${items.map(item).join('')}</ul></section>`;
  }
  if (extras.length) h+=`<section><h2>📝 Extras</h2><ul>${extras.map(x=>item({name:x.text})).join('')}</ul></section>`;
  const home=list.filter(i=>i.home), stp=list.filter(i=>i.staple && !i.home);
  if (home.length) h+=`<section><h2>🏠 ${esc(tr('Maybe at home — check'))}</h2><ul>${home.map(item).join('')}</ul></section>`;
  if (stp.length) h+=`<section><h2>🧂 ${esc(tr('Basics — check'))}</h2><ul>${stp.map(item).join('')}</ul></section>`;
  h+='</div>';
  if (meals.length) h+=`<div class="meals"><h2>🍳 ${esc(tr('Cooking this week'))}</h2><p>${meals.map(m=>esc(tr(DAYS[m.di])+' · '+V(m.r).title+' ('+m.e.servings+')')).join(' &nbsp;•&nbsp; ')}</p></div>`;
  let el=$('#print'); if (!el){ el=document.createElement('div'); el.id='print'; el.setAttribute('data-notr',''); document.body.appendChild(el); }
  el.innerHTML=h;
  setTimeout(()=>window.print(), 60);
}

/* ---- Import helpers ---- */
function quickParse(text){
  const lines=String(text).split('\n').map(l=>l.trim()).filter(Boolean);
  if (!lines.length) return null;
  let title=lines[0].replace(/^#+\s*/,'').slice(0,90);
  let servings=null, time=null;
  const all=lines.join('\n');
  let m=all.match(/(?:serves|servings?|yield|makes)\s*:?\s*(\d+)/i); if (m) servings=+m[1];
  m=all.match(/(?:total time|time|ready in)\s*:?\s*(\d+)\s*(?:min|minutes)/i); if (m) time=+m[1];
  let ingredients=[], steps=[], sec=null, sawHeader=false;
  for (let i=1;i<lines.length;i++){
    const l=lines[i];
    if (/^#*\s*ingredients?\s*:?\s*$/i.test(l)){ sec='i'; sawHeader=true; continue; }
    if (/^#*\s*(instructions?|directions?|method|steps?|preparation|how to make( it)?)\s*:?\s*$/i.test(l)){ sec='s'; sawHeader=true; continue; }
    if (/^#*\s*(notes?|nutrition)\s*:?\s*$/i.test(l)){ sec='n'; continue; }
    if (/^(serves|servings?|yield|makes|prep time|cook time|total time)\b/i.test(l)) continue;
    if (sec==='i') ingredients.push(l.replace(/^[-–•*▢☐□•]+\s*/,''));
    else if (sec==='s') steps.push(l.replace(/^(step\s*)?\d+[.):]\s*/i,'').replace(/^[-–•*]\s*/,''));
    else if (sec==='n') {}
    else if (!sawHeader){
      const p=parseIng(l);
      const looksIng = (p.amt!=null && l.length<80) || /^[-–•*▢☐□•]/.test(l) && l.length<70;
      if (looksIng) ingredients.push(l.replace(/^[-–•*▢☐□•]+\s*/,'')); else if (l.length>25) steps.push(l.replace(/^(step\s*)?\d+[.):]\s*/i,''));
    }
  }
  return {title, servings:servings||4, time:time||'', tags:[], ingredients, steps, notes:''};
}
function recipeFromAI(val){
  return {title:val.title||'', servings:val.servings||4, time:val.time_minutes||'', meal:Array.isArray(val.meal_types)?val.meal_types.filter(m=>['breakfast','main','snack'].includes(m)):undefined,
    tags:Array.isArray(val.tags)?val.tags.map(String):[], ingredients:Array.isArray(val.ingredients)?val.ingredients.map(String):[],
    steps:Array.isArray(val.steps)?val.steps.map(String):[], notes:val.notes||'', source:val.source||'', photo:val.image||''};
}
async function aiImport(){
  const text=($('#impText')||{}).value||'';
  const file=$('#impImg') && $('#impImg').files[0];
  if (!text.trim() && !file){ toast('Paste a recipe or add a screenshot'); return; }
  const btn=$('#aiBtn'); btn.disabled=true; btn.innerHTML='<span class="spin"></span> Reading…';
  try{
    let image=null;
    if (file){ const s=await shrinkImage(file, 1600, 0.85); image={mime:'image/jpeg', data:await blobToB64(s.blob)}; }
    const val=await api.ai('import', { text:text.slice(0,15000), image });
    if (!val || val.error) throw new Error((val&&val.error)||'No recipe found');
    sheetEditor(recipeFromAI(val)); toast('Check it over, then save');
  }catch(e){
    btn.disabled=false; btn.textContent='✨ Read it with AI';
    toast(aiErrorText(e) || 'Couldn’t read a recipe from that. Try Quick parse.');
  }
}
async function urlImport(){
  const url=(($('#impUrl')||{}).value||'').trim();
  if (!/^https?:\/\//i.test(url)){ toast('Paste a full link starting with https://'); return; }
  const btn=$('#urlBtn'); btn.disabled=true; btn.innerHTML='<span class="spin"></span>';
  try{
    const val=await api.ai('url', { url });
    if (!val || val.error) throw new Error((val&&val.error)||'No recipe found');
    const r=recipeFromAI(val); if (!r.source) r.source=url;
    sheetEditor(r); toast('Check it over, then save');
  }catch(e){
    btn.disabled=false; btn.textContent='Import';
    toast(aiErrorText(e) || 'Couldn’t find a recipe on that page. Try pasting the text instead.');
  }
}

/* ---- Starter recipes ---- */
const STARTERS=[
 {title:'Lemon garlic chicken & rice bowls', emoji:'🍋', servings:4, time:40, tags:['chicken','meal prep','high protein'],
  ingredients:['1.5 lb chicken breast','3 garlic cloves, minced','1 lemon','2 tbsp olive oil','1 tsp dried oregano','1.5 cups rice','1 head broccoli','salt','black pepper'],
  steps:['Cook the rice according to the package.','Cut chicken into bite-size pieces and toss with olive oil, garlic, oregano, lemon zest and juice, salt and pepper.','Sear chicken in a hot pan 6–8 minutes until cooked through.','Steam or roast broccoli florets until tender-crisp.','Divide rice, chicken and broccoli into 4 containers.']},
 {title:'Turkey & bean chili', emoji:'🌶️', servings:6, time:45, tags:['turkey','freezer friendly','high protein'],
  ingredients:['1 lb ground turkey','1 onion, diced','3 garlic cloves, minced','1 bell pepper, diced','1 can (15 oz) black beans, drained','1 can (15 oz) kidney beans, drained','1 can (28 oz) crushed tomatoes','2 tbsp chili powder','1 tsp ground cumin','1 cup chicken broth','salt'],
  steps:['Brown the turkey in a large pot, breaking it up.','Add onion, bell pepper and garlic; cook 5 minutes.','Stir in chili powder and cumin for 1 minute.','Add beans, tomatoes and broth. Simmer 25 minutes.','Season with salt. Keeps 4 days in the fridge or 3 months frozen.']},
 {title:'Chickpea coconut curry', emoji:'🍛', servings:4, time:30, tags:['vegetarian','one pot'],
  ingredients:['1 tbsp olive oil','1 onion, diced','3 garlic cloves, minced','1 tbsp fresh ginger, grated','2 tbsp curry powder','2 cans (15 oz) chickpeas, drained','1 can (13.5 oz) coconut milk','1 can (14 oz) diced tomatoes','3 cups spinach','1.5 cups rice','salt'],
  steps:['Cook the rice.','Soften onion in oil, then add garlic, ginger and curry powder for 1 minute.','Add chickpeas, coconut milk and tomatoes. Simmer 15 minutes.','Stir in spinach until wilted; season with salt.','Serve over rice.']},
 {title:'Beef & broccoli stir-fry', emoji:'🥦', servings:4, time:25, tags:['beef','quick'],
  ingredients:['1 lb flank steak, thinly sliced','1 head broccoli','3 garlic cloves, minced','1/3 cup soy sauce','1 tbsp honey','1 tbsp cornstarch','1 tbsp fresh ginger, grated','1 tbsp vegetable oil','1.5 cups rice'],
  steps:['Cook the rice.','Whisk soy sauce, honey, cornstarch, garlic, ginger and 1/4 cup water.','Sear beef in hot oil in batches; set aside.','Stir-fry broccoli 3–4 minutes, return beef, add sauce and toss until glossy.','Serve over rice.']},
 {title:'Greek chicken sheet-pan', emoji:'🫒', servings:4, time:35, tags:['chicken','sheet pan','high protein'],
  ingredients:['1.5 lb chicken thighs','2 bell peppers','1 red onion','1 cucumber','1 cup cherry tomatoes','2 tbsp olive oil','1 tsp dried oregano','1 lemon','4 oz feta cheese','1 cup Greek yogurt','salt'],
  steps:['Heat oven to 425°F (220°C).','Toss chicken, peppers and onion with oil, oregano, lemon juice and salt on a sheet pan.','Roast 25 minutes.','Dice cucumber and tomatoes; mix with a squeeze of lemon.','Serve with feta and a spoon of Greek yogurt.']},
 {title:'Berry overnight oats', emoji:'🥣', servings:2, time:5, tags:['breakfast','vegetarian','quick'],
  ingredients:['1 cup rolled oats','1 cup milk','1/2 cup Greek yogurt','1 tbsp chia seeds','1 tbsp honey','1 cup berries'],
  steps:['Mix oats, milk, yogurt, chia and honey.','Divide into 2 jars and top with berries.','Refrigerate overnight. Keeps 3 days.']}
];
function addStarters(){
  STARTERS.forEach((s,i)=>{ const id=uid('r-'); S.recipes[id]={...clone(s), id, fav:false, notes:'', source:'', created:Date.now()+i}; persist(id); });
  render(); toast('Added 6 recipes');
}

/* ---- Event wiring ---- */
const A={
  tab:t=>{ UI.tab=t.dataset.t; if (UI.sheet) closeSheet(); else render(); window.scrollTo(0,0); },
  wk:t=>{ UI.week=addDays(UI.week, 7*(+t.dataset.d)); render(); },
  settings:()=>sheetSettings(),
  closeSheet:()=>closeSheet(),
  autoplan:()=>sheetAuto(),
  autoDay:t=>{ const i=+t.dataset.i; const a=UI.auto.days; const k=a.indexOf(i); if (k<0) a.push(i); else a.splice(k,1); t.classList.toggle('on'); },
  autoSlotT:t=>{ const a=UI.auto.slots, v=t.dataset.v, k=a.indexOf(v); if (k<0) a.push(v); else a.splice(k,1); readAutoChecks(); sheetAuto(true); },
  autoBatch:t=>{ UI.auto.batch=t.dataset.v==='1'; readAutoChecks(); sheetAuto(true); },
  runAuto:()=>{ readAutoChecks(); runAuto(); },
  step:t=>{ const n=t.dataset.n, d=+t.dataset.d;
    if (n==='pick'){ UI.pick.servings=Math.max(1,UI.pick.servings+d); $('#st-pick').textContent=UI.pick.servings; }
    if (n==='auto'){ UI.auto.servings=Math.max(1,UI.auto.servings+d); $('#st-auto').textContent=UI.auto.servings; }
    if (n.startsWith('v-')){ const k=n.slice(2); UI.auto.variety[k]=Math.max(1,Math.min(10,(UI.auto.variety[k]||1)+d)); $('#st-'+n).textContent=UI.auto.variety[k]; }
    if (n==='pr'){ UI.pr.servings=Math.max(1,UI.pr.servings+d); $('#st-pr').textContent=UI.pr.servings; }
    if (n==='prw'){ UI.pr.reps=Math.min(26,Math.max(1,UI.pr.reps+d)); sheetPlanRecipe(UI.pr.id, true); }
    if (n==='prc'){ UI.pr.cook=Math.max(1,UI.pr.cook+d); UI.pr.cookTouched=true; sheetPlanRecipe(UI.pr.id, true); }
    if (n==='prp'){ const P=UI.pr; P.per=Math.max(1,P.per+d); if (!P.cookTouched && P.cells.length) P.cook=P.cells.length*P.per; sheetPlanRecipe(P.id, true); }
    if (n==='spp'){ UI.split.per=Math.max(1,UI.split.per+d); sheetSplit(UI.split.id, true); }
    if (n==='entry'){ const e=curEntry(); if (!e) return; e.servings=Math.max(1,(e.servings||1)+d); persist('plan'); sheetEntry(UI.entry.di, UI.entry.id); }
  },
  addMeal:t=>sheetPicker(+t.dataset.di),
  pickSlot:t=>{ UI.pick.slot=t.dataset.v; UI.pick.all=false; segOn(t); $('#pickList').innerHTML=pickList(($('#pickQ')||{}).value); },
  pickAll:()=>{ UI.pick.all=!UI.pick.all; $('#pickList').innerHTML=pickList(($('#pickQ')||{}).value); },
  mtype:t=>{ UI.mtype=t.dataset.v; render(); },
  edType:t=>{ t.classList.toggle('on'); const on=[...t.parentElement.querySelectorAll('.tag.on')].map(b=>b.dataset.v); $('#edMeal').value=on.join(','); },
  pickRecipe:t=>{ addEntries([UI.pick.di], t.dataset.id, UI.pick.slot, UI.pick.servings); closeSheet(); },
  goRecipes:()=>{ UI.tab='recipes'; closeSheet(); },
  entry:(t,ev)=>{ if (ev.target.closest('[data-a="swap"]')) return; sheetEntry(+t.dataset.di, t.dataset.id); },
  swap:(t,ev)=>{ ev.stopPropagation(); swapEntry(+t.dataset.di, t.dataset.id); },
  entrySlot:t=>{ const e=curEntry(); if (!e) return; e.slot=t.dataset.v; segOn(t); persist('plan'); },
  removeEntry:()=>{ const {di,id}=UI.entry; const week=getWeek(UI.week,true); let n=0;
    week.days=week.days.map(list=>list.filter(x=>{ const kill=x.id===id||x.of===id; if (kill) n++; return !kill; }));
    persist('plan'); closeSheet(); if (n>1) toast('Removed, along with its leftovers'); },
  clearWeek:t=>{ if (t.dataset.sure){ delete S.plan.weeks[UI.week]; persist('plan'); render(); toast('Week cleared'); } else { t.dataset.sure='1'; t.textContent='Tap again to clear'; t.classList.add('danger'); } },
  tag:t=>{ UI.tag=t.dataset.v; render(); },
  newRecipe:()=>sheetEditor(),
  importRecipe:()=>sheetImport(),
  quickImport:()=>{ const r=quickParse(($('#impText')||{}).value||''); if (!r){ toast('Paste a recipe first'); return; } sheetEditor(r); toast('Check it over, then save'); },
  aiImport:()=>aiImport(),
  starters:()=>addStarters(),
  openRecipe:t=>sheetRecipe(t.dataset.id),
  scale:t=>{ const v=Math.max(1,+t.dataset.v); sheetRecipe(t.dataset.id, v); },
  stepDone:t=>t.classList.toggle('done'),
  fav:t=>{ const r=S.recipes[t.dataset.id]; if (!r) return; const f=toggleFav(r); t.textContent=tr(f?'★ Favorite':'☆ Favorite'); },
  rf:t=>{ UI.rf=t.dataset.v; render(); },
  profile:()=>sheetProfile(false),
  invites:()=>sheetInvites(),
  contact:()=>sheetContact(),
  help:t=>sheetHelp(t && t.dataset && t.dataset.v),
  a2hsHide:()=>{ try{ localStorage.setItem('prep.a2hs.hide','1'); }catch(e){} render(); },
  askShortcut:t=>{ const name=t.dataset.v==='health'? 'Prep Health' : 'Prep Compras'; UI.fb={kind:'question'};
    sheetContact(L2(`Olá! Podes enviar-me o link do atalho “${name}”, por favor?`, `Hi! Could you send me the link to the “${name}” shortcut, please?`)); },
  cook:t=>startCook(t.dataset.id, UI.sheet && UI.sheet.sv),
  cookClose:()=>{ if (COOK && COOK.timers.some(t=>!t.done) && !confirm(tr('A timer is still running. Leave cooking mode?'))) return; stopCook(); },
  cookNext:()=>{ if (!COOK) return; COOK.i++; renderCook(); },
  cookPrev:()=>{ if (!COOK) return; COOK.i=Math.max(0,COOK.i-1); renderCook(); },
  cookIng:()=>{ if (!COOK) return; COOK.showIng=!COOK.showIng; renderCook(); },
  cookTimer:t=>{ if (!COOK) return; const sec=+t.dataset.sec; COOK.timers.push({id:uid('t'), step:COOK.i, sec, end:Date.now()+sec*1000}); try{ AUDIO&&AUDIO.resume&&AUDIO.resume(); }catch(e){} tickCook(); toast('⏱ '+fmtDur(sec)+' — '+tr('timer started')); },
  cookPause:t=>{ const x=COOK&&COOK.timers.find(y=>y.id===t.dataset.id); if (!x) return; if (x.paused){ x.end=Date.now()+x.left*1000; x.paused=false; } else { x.left=(x.end-Date.now())/1000; x.paused=true; } tickCook(); },
  cookTimerX:t=>{ if (!COOK) return; COOK.timers=COOK.timers.filter(y=>y.id!==t.dataset.id); tickCook(); },
  ratePick:t=>{ UI.rateFor=t.dataset.id; UI.rateSel=+t.dataset.v; const note=($('#rateNote')||{}).value; const z=$('#rateZone'); z.innerHTML=rateZone(t.dataset.id); if (note!=null) $('#rateNote').value=note; },
  rateSave:async t=>{ const rid=t.dataset.id; const list=RATINGS[rid]||[]; const mine=list.find(x=>x.user_id===ME.id); const stars=UI.rateFor===rid && UI.rateSel? UI.rateSel : mine&&mine.stars; if (!stars) return;
    t.disabled=true; try{ await api.rate(rid, stars, ($('#rateNote').value||'').trim()); UI.rateSel=null; toast('⭐ '+tr('Thanks for rating!')); await loadRatings(rid); if (!UI.sheet) render(); }catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  rateDel:async t=>{ const rid=t.dataset.id, u=t.dataset.u; if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent=tr('Tap again'); return; } try{ await api.unrate(rid, u); UI.rateSel=null; await loadRatings(rid); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  goalsOpen:()=>sheetGoals(),
  hExp:t=>sheetExp(t.dataset.id),
  expClear:t=>{ const x=pantry().find(y=>y.id===t.dataset.id); if (x){ delete x.exp; persist('settings'); } closeSheet(); },
  tplSave:()=>sheetSaveTemplate(),
  tplOpen:()=>sheetTemplates(),
  tplUse:t=>{ const tp=templates().find(x=>x.id===t.dataset.id); if (!tp) return; const wk=getWeek(UI.week,false); if (t.dataset.m==='replace' && wk.days.some(l=>l.length) && !confirm(tr('Replace everything planned this week?'))) return; applyTemplate(tp, t.dataset.m); },
  tplDel:t=>{ if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent=tr('Tap again'); return; } S.settings.templates=templates().filter(x=>x.id!==t.dataset.id); persist('settings'); sheetTemplates(); },
  clearQ:()=>{ UI.q=''; render(); const q=$('#q'); if (q) q.focus(); },
  clearPickQ:()=>{ const q=$('#pickQ'); if (!q) return; q.value=''; $('#pickList').innerHTML=pickList(''); q.parentElement.querySelector('.sclear').classList.add('hide'); q.focus(); },
  news:()=>sheetNews(true),
  newsOk:()=>closeSheet(),
  inbox:()=>sheetInbox(),
  inboxF:t=>{ UI.inboxF=t.dataset.v; renderInbox(); },
  fbKind:t=>{ UI.fb={kind:t.dataset.v}; document.querySelectorAll('[data-a=fbKind]').forEach(b=>b.classList.toggle('on', b===t)); const ta=$('form[data-f=sendFb] textarea'); if (ta) ta.placeholder=tr(t.dataset.v==='bug'? 'What happened, and what were you doing just before?' : 'Write your message here'); },
  fbShotRm:()=>{ UI.fbShot=null; $('#fbShotTxt').textContent=tr('Add a screenshot (optional)'); $('#fbShotRm').classList.add('hide'); },
  fbSave:async t=>{ const id=t.dataset.id, st=t.dataset.s; const reply=(($('#rep-'+id)||{}).value||'').trim(); t.disabled=true;
    try{ await api.updateFeedback(id, { status:st, reply:reply||null }); const r=INBOX.rows.find(x=>x.id===id); if (r){ r.status=st; r.reply=reply||null; }
      REVIEW.fbNew=(INBOX.rows||[]).filter(x=>x.status==='new').length; toast(st==='done'? tr('Marked as resolved') : tr('Saved')); renderInbox(); }
    catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  pwOpen:()=>sheetPassword(false),
  users:()=>sheetUsers(),
  userOpen:t=>sheetUser(t.dataset.id),
  giveInv:async t=>{ const id=t.dataset.id, n=+t.dataset.n; t.disabled=true; try{ await api.grantInvites(id, n); const u=USERS.find(x=>x.id===id); if (u) u.invite_limit+=n; toast(`＋${n} ${tr(n===1?'invite':'invites')}`); sheetUser(id); }catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  askMoreOpen:()=>{ const z=$('#askMoreZone'); if (!z) return; z.innerHTML=`<form data-f="askMore" class="day mt" style="padding:12px"><h3 style="margin:0 0 6px">${tr('Ask for more invites')}</h3>
      <div class="row" style="justify-content:space-between"><span class="meta">${tr('How many?')}</span><select class="field" name="extra" style="width:90px">${[1,2,3,5].map(n=>`<option ${n===2?'selected':''}>${n}</option>`).join('')}</select></div>
      <textarea class="field mt" name="reason" maxlength="300" placeholder="${esc(tr('Who would you like to invite? (optional)'))}"></textarea>
      <button class="btn primary block mt" type="submit">${tr('Send request')}</button></form>`; z.scrollIntoView({behavior:'smooth'}); },
  reInvite:async t=>{ t.disabled=true; try{ await api.ai('invite', { email:t.dataset.e, resend:true }); toast(tr('Invite sent again')); }catch(e){ t.disabled=false; toast(inviteError(e)); } },
  accYes:async t=>{ const a=REVIEW.access.find(x=>x.id===t.dataset.id); if (!a) return; t.disabled=true; t.innerHTML='<span class="spin"></span>';
    try{ await api.ai('invite', { email:a.email, request_id:a.id }); REVIEW.access=REVIEW.access.filter(x=>x.id!==a.id); toast('✅ '+tr('Invite sent to')+' '+a.email); sheetReview(); }
    catch(e){ const m=String(e&&e.message||''); if (/already/.test(m)){ await api.decideAccess(a.id,'approved').catch(()=>{}); REVIEW.access=REVIEW.access.filter(x=>x.id!==a.id); toast(tr('That person already has an account or was already invited.')); sheetReview(); } else { t.disabled=false; t.textContent='✅ '+tr('Invite'); toast(inviteError(e)); } } },
  accNo:async t=>{ if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent=tr('Tap again'); return; } try{ await api.decideAccess(t.dataset.id,'denied'); REVIEW.access=REVIEW.access.filter(x=>x.id!==t.dataset.id); sheetReview(); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  moreYes:async t=>{ const m=REVIEW.more.find(x=>x.id===t.dataset.id); if (!m) return; t.disabled=true; try{ await api.grantInvites(m.user_id, m.extra, m.id); REVIEW.more=REVIEW.more.filter(x=>x.id!==m.id); toast(`✅ ＋${m.extra} ${tr('invites')}`); sheetReview(); }catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  moreNo:async t=>{ if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent=tr('Tap again'); return; } try{ await api.denyMore(t.dataset.id); REVIEW.more=REVIEW.more.filter(x=>x.id!==t.dataset.id); sheetReview(); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  avRemove:()=>{ UI.avatarNew=null; UI.avatarDel=true; const p=$('#avPrev'); p.style.backgroundImage=''; p.classList.remove('has'); p.textContent='🙂'; $('#avRm').classList.add('hide'); },
  submitRecipe:t=>{ const r=S.recipes[t.dataset.id]; if (!r || !isMine(r)) return; r.status='pending'; persist(r.id); notifyAdmin('recipe', r.title); sheetRecipe(r.id, UI.sheet&&UI.sheet.sv, true); toast(tr('Sent to the admin for approval')); },
  review:()=>sheetReview(),
  revRefresh:()=>{ refreshReview(); toast(tr('Refreshing…')); },
  revOpen:t=>sheetReviewRecipe(t.dataset.id),
  rejOpen:t=>sheetReject(t.dataset.k, t.dataset.id, t.dataset.r, t.dataset.back),
  rejPick:t=>{ const ta=$('#rejNote'); const v=REJECT_REASONS[UI.rej.kind][+t.dataset.i]; ta.value = ta.value.trim()? ta.value.trim()+' '+v : v; t.classList.add('on'); },
  rejBack:()=>{ const b=UI.rej||{}; if (b.kind==='recipe') sheetReviewRecipe(b.id); else rejectDone(); },
  rejGo:async t=>{ const b=UI.rej; if (!b) return; const note=($('#rejNote').value||'').trim().slice(0,300); t.disabled=true;
    try{
      if (b.kind==='recipe'){ await api.setStatus(b.id,'rejected',note); REVIEW.recipes=REVIEW.recipes.filter(x=>x.id!==b.id); toast(tr('Rejected — only its author sees it')); }
      else { await api.rejectPhoto(b.id, note); REVIEW.photos=REVIEW.photos.filter(x=>x.id!==b.id); delete PHOTOS[b.rid]; toast(tr('Photo rejected')); }
      rejectDone();
    }catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  revApprove:async t=>{ const id=t.dataset.id; t.disabled=true; try{ await api.setStatus(id,'public'); REVIEW.recipes=REVIEW.recipes.filter(x=>x.id!==id); toast('✅ '+tr('Approved — everyone can see it now')); sheetReview(); loadFromServer(); }catch(e){ t.disabled=false; toast(tr('Couldn’t do that — try again.')); } },
  revReject:async t=>{ const id=t.dataset.id; if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent=tr('Tap again to reject'); return; } try{ await api.setStatus(id,'rejected'); REVIEW.recipes=REVIEW.recipes.filter(x=>x.id!==id); toast(tr('Rejected — only its author sees it')); sheetReview(); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  revEdit:t=>{ const row=REVIEW.recipes.find(x=>x.id===t.dataset.id); if (!row) return; S.recipes[row.id]={...(row.data||{}), id:row.id, owner:row.user_id, status:'pending'}; sheetEditor(S.recipes[row.id]); },
  phApprove:async t=>{ const id=t.dataset.id, rid=t.dataset.r; try{ await api.setPhotoStatus(id,'approved'); REVIEW.photos=REVIEW.photos.filter(x=>x.id!==id); delete PHOTOS[rid]; toast('✅ '+tr('Photo approved')); if (UI.sheet && UI.sheet.kind==='review') sheetReview(); else loadPhotos(rid); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  phDel:async t=>{ const id=t.dataset.id, rid=t.dataset.r; if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent='?'; return; } try{ await api.removePhoto(id); REVIEW.photos=REVIEW.photos.filter(x=>x.id!==id); delete PHOTOS[rid]; toast(tr('Photo removed')); if (UI.sheet && UI.sheet.kind==='review') sheetReview(); else loadPhotos(rid); }catch(e){ toast(tr('Couldn’t do that — try again.')); } },
  phMain:async t=>{ const rid=t.dataset.r, p=(PHOTOS[rid]||[]).find(x=>x.id===t.dataset.id), r=S.recipes[rid]; if (!p || !r || !canWrite(r)) return;
    t.disabled=true; r.photo=await copyPhotoToMine(p.url); persist(rid); toast(tr('Main photo updated')); sheetRecipe(rid, UI.sheet&&UI.sheet.sv, true); },
  editRecipe:t=>sheetEditor(S.recipes[t.dataset.id]),
  copyRecipe:t=>copyText(recipeText(S.recipes[t.dataset.id]),'Recipe copied — paste it to a friend'),
  photoRemove:()=>{ UI.editPhoto=''; const p=$('#photoPrev'); p.style.backgroundImage=''; p.classList.remove('has'); p.textContent='📷'; $('#photoRm').classList.add('hide'); $('#photoBtnTxt').textContent='Add photo'; },
  estimate:t=>{ estimateMacros(t.dataset.id); },
  estimateAll:async t=>{ const ids=Object.values(S.recipes).filter(r=>canWrite(r) && isVisible(r) && (r.ingredients||[]).length && (!r.macros || r.macros.sig!==macroSig(r))).map(r=>r.id);
    t.disabled=true; let n=0; for (const id of ids){ t.textContent=`Estimating ${++n} of ${ids.length}…`; await estimateMacros(id, true); }
    render(); toast('Macros estimated'); },
  retryTr:t=>{ const id=t.dataset.id; delete TRFAIL[id+'|'+LANG]; trOff=false; trGlobal=''; trToasted=false;
    if (UI.sheet && UI.sheet.kind==='shared') sheetShared(UI.sheet.owner, UI.sheet.rid, true); else sheetRecipe(id, UI.sheet&&UI.sheet.sv, true); },
  showOrig:t=>{ const id=t.dataset.id; SHOW_ORIGINAL[id]=!SHOW_ORIGINAL[id]; sheetRecipe(id, UI.sheet&&UI.sheet.sv, true); },
  lang:t=>{ const v=t.dataset.v; setLang(v); S.settings.lang=LANG; if (ME.id){ persist('settings'); render(); } else showSignin(UI.signinStep||'email', UI.signinEmail); },
  importFile:()=>{ const inp=$('#impFile'); if (inp) inp.click(); },
  rtab:t=>{ UI.rtab=t.dataset.v; UI.tag=''; render(); },
  bookBy:t=>{ UI.bookBy=t.dataset.v; render(); },
  share:t=>{ const r=S.recipes[t.dataset.id]; if (!r) return; r.shared=true; persist(r.id); sheetRecipe(r.id); toast('Shared — friends can see it in the book'); },
  unshare:t=>{ const r=S.recipes[t.dataset.id]; if (!r) return; r.shared=false; persist(r.id); sheetRecipe(r.id); toast('Removed from the shared book'); },
  bookRefresh:()=>{ loadBook(true); render(); },
  signOut:async()=>{ try{ await flushAll(); }catch(e){} try{ localStorage.removeItem(cacheKey()); }catch(e){} await api.signOut(); location.reload(); },
  urlImport:()=>urlImport(),
  openShared:t=>sheetShared(t.dataset.o, t.dataset.id),
  saveShared:async t=>{ const o=t.dataset.o, rid=t.dataset.id; const r=bookList().find(x=>x.owner===o && x.rid===rid); if (!r) return;
    t.disabled=true; t.textContent='Saving…';
    const id=uid('r-');
    const photo = r.photo? await copyPhotoToMine(r.photo) : '';
    S.recipes[id]={title:r.title, emoji:r.emoji||'', servings:r.servings||4, time:r.time||'', tags:(r.tags||[]).map(String), ingredients:(r.ingredients||[]).map(String),
      steps:(r.steps||[]).map(String), notes:r.notes||'', source:r.source||'', meal:mealTypes(r), fav:false, shared:false, created:Date.now(), id, from:{uid:o, rid}, photo};
    const sm=r.macros; if (sm && isFinite(sm.cal)) S.recipes[id].macros={...sm, sig:macroSig(S.recipes[id]), at:Date.now()};
    if (r.tr && typeof r.tr==='object') S.recipes[id].tr=JSON.parse(JSON.stringify(r.tr));  // keep the translations, so nobody has to translate it again
    if (r.lang) S.recipes[id].lang=r.lang;
    persist(id); sheetRecipe(id); toast('Saved to your recipes');
    if (!S.recipes[id].macros && AI_ON) estimateMacros(id, true); },
  estimateShared:async t=>{ const id=t.dataset.id; t.disabled=true; t.innerHTML='<span class="spin dark"></span>'; await estimateMacros(id); if (UI.sheet && UI.sheet.kind==='shared') sheetShared(ME.id, id); },
  modRemove:t=>{ const rid=t.dataset.id; if (!t.dataset.sure){ t.dataset.sure='1'; t.textContent='Tap again to remove'; return; }
    api.adminUnshare(rid).then(()=>{ BOOK.rows=BOOK.rows.filter(x=>x.id!==rid); closeSheet(); toast('Removed from the book'); }).catch(()=>toast('Couldn’t remove it.')); },
  askDelete:t=>{ $('#delZone').innerHTML=`<p class="sub">Delete this recipe? It'll also come off your meal plans${S.recipes[t.dataset.id]&&S.recipes[t.dataset.id].status==='public'?' and everyone else’s list':''}.</p><div class="row mt"><button class="btn danger sm" data-a="doDelete" data-id="${esc(t.dataset.id)}">Yes, delete</button><button class="btn ghost sm" data-a="cancelDelete" data-id="${esc(t.dataset.id)}">Keep it</button></div>`; },
  cancelDelete:t=>sheetRecipe(t.dataset.id),
  doDelete:t=>{ const id=t.dataset.id; const ph=S.recipes[id] && S.recipes[id].photo; delete S.recipes[id]; persist(id);
    if (ph && isOurPhoto(ph) && ph.includes('/'+ME.id+'/')) api.deletePhoto(ph).catch(()=>{});

    let changed=false; for (const w of Object.values(S.plan.weeks)) w.days=w.days.map(l=>l.filter(e=>{ if (e.rid===id){changed=true;return false;} return true; }));
    if (changed) persist('plan'); closeSheet(); toast('Deleted'); },
  planRecipe:t=>sheetPlanRecipe(t.dataset.id),
  prDay:t=>{ const i=+t.dataset.i; const a=UI.pr.days; const k=a.indexOf(i);
    { const o=occupiedMeals(UI.pr.week).get(i+'|'+UI.pr.slot); if (o && k<0) toast(`${tr('You already have')} ${o.join(', ')} ${tr('here — it will be added as well')}`); } if (k<0) a.push(i); else a.splice(k,1); sheetPlanRecipe(UI.pr.id, true); },
  prCook:t=>{ UI.pr.cookDay=+t.dataset.i; sheetPlanRecipe(UI.pr.id, true); },
  prMode:t=>{ UI.pr.mode=t.dataset.v; sheetPlanRecipe(UI.pr.id, true); },
  prSlot:t=>{ UI.pr.slot=t.dataset.v; segOn(t); },
  prCell:t=>{ const P=UI.pr; const k=t.dataset.i+'|'+t.dataset.s; const o=occupiedMeals(P.week).get(k);
    if (o && !P.cells.includes(k)) toast(`${tr('You already have')} ${o.join(', ')} ${tr('here — it will be added as well')}`);
    toggleCell(P.cells, +t.dataset.i, t.dataset.s); if (!P.cookTouched) P.cook=Math.max(1, P.cells.length*P.per || (S.recipes[P.id]||{}).servings || 1); sheetPlanRecipe(P.id, true); },
  prSave:()=>{ const P=UI.pr;
    if (P.mode==='batch'){
      if (!P.cells.length){ toast('Pick a day'); return; }
      for (let k=0;k<P.reps;k++){
        const week=getWeek(addDays(P.week,7*k),true); const cookId=uid('e');
        week.days[P.cookDay].push({id:cookId, rid:P.id, batch:true, slot:'Prep', servings:P.cook});
        sortCells(P.cells).forEach(c=>week.days[c.di].push({id:uid('e'), rid:P.id, slot:c.s, servings:P.per, leftover:true, of:cookId}));
      }
      persist('plan');
    } else { if (!P.days.length){ toast('Pick a day'); return; } for (let k=0;k<P.reps;k++) addEntries(P.days, P.id, P.slot, P.servings, addDays(P.week,7*k)); }
    UI.week=P.week; UI.tab='plan'; closeSheet(); toast(P.reps>1? tr('Added to')+' '+P.reps+' '+tr('weeks') : 'Added to your plan'); },
  prWk:t=>{ const P=UI.pr; P.week=addDays(P.week, 7*(+t.dataset.d)); sheetPlanRecipe(P.id, true); },
  splitOpen:t=>sheetSplit(t.dataset.id),
  hLoc:t=>{ UI.hloc=t.dataset.v; segOn(t); setTimeout(()=>{ const i=$('#homeIn'); if (i) i.focus(); }); },
  hDel:t=>{ const P=pantry(); const k=P.findIndex(x=>x.id===t.dataset.id); if (k>=0){ P.splice(k,1); persist('settings'); render(); } },
  hMove:t=>{ const x=pantry().find(x=>x.id===t.dataset.id); if (!x) return; const order=LOCS.map(l=>l[0]); x.loc=order[(order.indexOf(x.loc||'pantry')+1)%3]; persist('settings'); render(); toast(tr('Moved to')+' '+locLabel(x.loc)); },
  hClear:t=>{ const loc=t.dataset.v; if (!confirm(tr('Remove everything from this section?'))) return; S.settings.pantry=pantry().filter(x=>(x.loc||'pantry')!==loc); persist('settings'); render(); },
  hType:t=>{ UI.htype=t.dataset.v; render(); },
  hMore:()=>{ UI.hmore=!UI.hmore; render(); },
  hMeal:t=>{ UI.hmeal=t.dataset.v; segOn(t); },
  hAI:()=>homeAI(),
  toHome:()=>{ const {list}=buildGrocery(UI.week); const ck=S.grocery.checked[UI.week]||{}; let n=0;
    const byLoc={}; list.filter(i=>ck[i.key] && !i.staple).forEach(i=>{ const l=guessLoc(i.key,i.aisle); (byLoc[l]=byLoc[l]||[]).push(i.name); });
    for (const [l,names] of Object.entries(byLoc)) n+=addHome(names,l);
    toast(n? `🏠 ${n} ${tr(n===1?'item added to At home':'items added to At home')}` : tr('Already at home')); render(); },
  calOpen:()=>sheetCalendar(),
  healthWeek:()=>sheetHealth(),
  healthDay:t=>{ const i=+t.dataset.i; const tt=dayTotals(UI.week,i); sendToHealth({date:addDays(UI.week,i), kcal:tt.kcal, protein:tt.protein, carbs:tt.carbs, fat:tt.fat}); },
  spDay:t=>{ const i=+t.dataset.i; const a=UI.split.days; const k=a.indexOf(i); if (k<0) a.push(i); else a.splice(k,1); sheetSplit(UI.split.id, true); },
  spSlot:t=>{ UI.split.slot=t.dataset.v; segOn(t); },
  spCell:t=>{ toggleCell(UI.split.cells, +t.dataset.i, t.dataset.s); sheetSplit(UI.split.id, true); },
  spSave:()=>{ const P=UI.split; if (!P.cells.length){ toast('Pick a day'); return; }
    const week=getWeek(UI.week,true); const f=findEntry(week, P.id); if (!f) return;
    sortCells(P.cells).forEach(c=>week.days[c.di].push({id:uid('e'), rid:f.e.rid, slot:c.s, servings:P.per, leftover:true, of:P.id}));
    persist('plan'); closeSheet(); toast('Added to your plan'); },
  pickPortion:t=>{ const week=getWeek(UI.week,true); const f=findEntry(week, t.dataset.id); if (!f) return;
    week.days[UI.pick.di].push({id:uid('e'), rid:f.e.rid, slot:UI.pick.slot, servings:UI.pick.servings, leftover:true, of:f.e.id});
    persist('plan'); closeSheet(); },
  moveEntry:t=>{ const to=+t.dataset.i; const {di,id}=UI.entry; if (to===di) return; const week=getWeek(UI.week,true);
    const k=week.days[di].findIndex(x=>x.id===id); if (k<0) return; const [e]=week.days[di].splice(k,1); week.days[to].push(e);
    persist('plan'); UI.entry={di:to,id}; sheetEntry(to,id); },
  check:t=>{ const k=t.dataset.k; const c=(S.grocery.checked[UI.week]||{})[k]; setChecked(k,!c); render(); },
  hideChecked:()=>{ UI.hideChecked=!UI.hideChecked; render(); },
  uncheckAll:()=>{ S.grocery.checked[UI.week]={}; persist('grocery'); render(); },
  copyList:()=>copyText(groceryText(),'List copied — paste it into Notes or a text'),
  remList:()=>sendToReminders(),
  printList:()=>printGrocery(),
  exportData:()=>copyText(JSON.stringify({app:'prep-meal-planner', v:1, recipes:S.recipes, plan:S.plan, settings:S.settings}),'Backup copied'),
  showImportData:()=>$('#impData').classList.remove('hide'),
  importData:async t=>{
    let j; try{ j=JSON.parse($('#impDataText').value); }catch(e){ toast('That doesn’t look like a backup.'); return; }
    await importBackup(j, t);
  },
};
// Bring recipes (and optionally a plan) in from a backup file or pasted text.
async function importBackup(j, btn){
  if (!j || typeof j!=='object' || !j.recipes){ toast('That doesn’t look like a backup.'); return; }
  if (btn){ btn.disabled=true; btn.textContent='Importing…'; }
  const keyOf=r=>(r.title||'').trim().toLowerCase()+'|'+String((r.ingredients||[])[0]||'').trim().toLowerCase();
  const have=new Map(Object.values(S.recipes).filter(isMine).map(x=>[keyOf(x), x.id]));
  const rs=Array.isArray(j.recipes)? Object.fromEntries(j.recipes.map((r,i)=>[r.id||('x'+i), r])) : j.recipes;
  let n=0; const idMap={}; const used=new Set();
  for (const [oldId,r] of Object.entries(rs)){
    if (!r || !r.title) continue;
    let ex=have.get(keyOf(r));
    if (!ex && j.mode==='update'){
      const t=(r.title||'').trim().toLowerCase();
      const same=Object.values(S.recipes).filter(x=>isMine(x) && (x.title||'').trim().toLowerCase()===t && !used.has(x.id));
      if (same.length===1) ex=same[0].id;
    }
    if (ex) used.add(ex);
    if (ex && j.mode==='update'){
      // replace the content of a recipe you already have (keeps it on your plans)
      const cur=S.recipes[ex]; const { from, shared, _dl, id:_i, photo:_p, ...rest } = r;
      if (Array.isArray(rest.notes)) rest.notes=rest.notes.join('\n');
      if ('photo' in r && !r.photo && cur.photo){ if (isOurPhoto(cur.photo) && cur.photo.includes('/'+ME.id+'/')) api.deletePhoto(cur.photo).catch(()=>{}); cur.photo=''; }
      Object.assign(cur, rest); delete cur.tr; cur.noShare=false;
      if (cur.macros) cur.macros.sig=macroSig(cur);
      persist(ex); idMap[oldId]=ex; n++; if (btn) btn.textContent=`Importing… ${n}`; continue;
    }
    if (ex){ idMap[oldId]=ex; continue; }
    const id=uid('r-'); idMap[oldId]=id;
    let photo=r.photo||'';
    if (photo.startsWith('data:image/')){ try{ const blob=await (await fetch(photo)).blob(); photo=await api.uploadPhoto(ME.id, blob); }catch(e){ photo=''; } }
    const { from, shared, _dl, ...rest } = r;
    if (Array.isArray(rest.notes)) rest.notes=rest.notes.join('\n');
    const rec={...rest, id, photo, shared:false, created:rest.created||Date.now()+n};
    if (rec.macros && !rec.macros.sig) rec.macros.sig=macroSig(rec);
    S.recipes[id]=rec; have.set(keyOf(rec), id); persist(id); n++;
    if (btn) btn.textContent=`Importing… ${n}`;
  }
  if (j.plan && j.plan.weeks){
    // plans made in the Claude version used Monday weeks unless they say otherwise
    const tmp={weeks:clone(j.plan.weeks), start:Number.isInteger(j.plan.start)? j.plan.start : 1};
    for (const w of Object.values(tmp.weeks)) (w.days||[]).forEach(l=>l.forEach(e=>{ if (idMap[e.rid]) e.rid=idMap[e.rid]; }));
    const keep=S.plan, keepG=S.grocery, keepA=S.settings.autoDays; S.plan=tmp; S.grocery={checked:{},extras:{}};
    if (tmp.start!==WS) remapWeeks(tmp.start, WS);
    const imported=S.plan.weeks; S.plan=keep; S.grocery=keepG; S.settings.autoDays=keepA;
    for (const [k,w] of Object.entries(imported)) if (!S.plan.weeks[k]) S.plan.weeks[k]=w;
    persist('plan');
  }
  closeSheet(); toast(`Imported ${n} recipe${n===1?'':'s'}`);
}
function segOn(t){ t.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on', b===t)); }
function curEntry(){ if (!UI.entry) return null; const w=getWeek(UI.week,false); return (w.days[UI.entry.di]||[]).find(x=>x.id===UI.entry.id); }

document.addEventListener('click', ev=>{
  const t=ev.target.closest('[data-a]'); if (!t) return;
  const f=A[t.dataset.a]; if (f){ ev.preventDefault(); f(t,ev); }
});
document.addEventListener('input', ev=>{
  const t=ev.target; const k=t.dataset && t.dataset.in; if (!k) return;
  if (k==='q'){ UI.q=t.value; render(); }
  if (k==='pickQ'){ $('#pickList').innerHTML=pickList(t.value); }
  const cb=t.parentElement && t.parentElement.querySelector('.sclear'); if (cb) cb.classList.toggle('hide', !t.value);
});
document.addEventListener('change', async ev=>{
  const t=ev.target;
  if (t.id==='impFile' && t.files && t.files[0]){
    const btn=$('#impFileBtn'); let j=null;
    try{ j=JSON.parse(await t.files[0].text()); }catch(e){ toast('That doesn’t look like a backup.'); return; }
    await importBackup(j, btn); return;
  }
  if (t.dataset && t.dataset.fbshot && t.files && t.files[0]){ const f=t.files[0]; t.value='';
    try{ const sh=await shrinkImage(f, 1600, 0.82); if (!sh.blob) throw 0; UI.fbShot=sh.blob; $('#fbShotTxt').textContent='✓ '+tr('Screenshot added'); $('#fbShotRm').classList.remove('hide'); }
    catch(e){ toast(tr('That photo couldn’t be used — try another.')); } return; }
  if (t.dataset && t.dataset.avatar && t.files && t.files[0]){ const f=t.files[0]; t.value='';
    try{ const sh=await shrinkImage(f, 400, 0.85); if (!sh.blob) throw 0; UI.avatarNew=sh.blob; UI.avatarDel=false; const p=$('#avPrev'); p.style.backgroundImage=`url('${sh.dataUrl}')`; p.classList.add('has'); p.textContent=''; $('#avRm').classList.remove('hide'); }
    catch(e){ toast(tr('That photo couldn’t be used — try another.')); } return; }
  if (t.dataset && t.dataset.cphoto && t.files && t.files[0]){ const f=t.files[0]; t.value=''; await addCommunityPhoto(t.dataset.cphoto, f); return; }
  if (!t.dataset || !t.dataset.photo || !t.files || !t.files[0]) return;
  const p=$('#photoPrev'); p.textContent='…';
  try{
    const s=await shrinkImage(t.files[0], 1200, 0.8);
    if (!s.blob){ p.textContent='📷'; toast('That photo couldn’t be used — try another.'); return; }
    UI.editPhoto=s; p.style.backgroundImage=`url('${s.dataUrl}')`; p.classList.add('has'); p.textContent='';
    $('#photoRm').classList.remove('hide'); $('#photoBtnTxt').textContent='Change photo';
  }catch(e){ p.textContent='📷'; toast('That photo couldn’t be read — try a JPG or PNG.'); }
  t.value='';
});
document.addEventListener('submit', ev=>{
  const f=ev.target; const k=f.dataset.f; if (!k) return; ev.preventDefault();
  if (k==='saveRecipe') saveRecipeFromForm(f);
  if (k==='homeAdd'){ const inp=$('#homeIn'); const v=inp.value.trim(); if (!v) return;
    const exp=($('#homeExpIn')||{}).value||''; const n=addHome(v.split(/[,;\n]+/), UI.hloc||'fridge', exp); inp.value=''; render(); const i2=$('#homeIn'); if (i2) i2.focus(); if (!n) toast(tr('Already on the list')); return; }
  if (k==='addExtra'){ const inp=$('#extra'); const v=inp.value.trim(); if (!v) return;
    const list=S.grocery.extras[UI.week]||(S.grocery.extras[UI.week]=[]); list.push({id:uid('x'), text:v}); persist('grocery'); inp.value=''; render(); }
  if (k==='calSave'){ const fd=new FormData(f); const times={}; for (const s of ['Breakfast','Lunch','Snack','Dinner','Prep']) times[s]=String(fd.get('t-'+s)||DEFAULT_TIMES[s]);
    S.settings.mealTimes=times; persist('settings'); UI.cal={prep:!!fd.get('prep'), alarm:!!fd.get('alarm')};
    downloadFile(`prep-${UI.week}.ics`, buildICS(UI.week, UI.cal), 'text/calendar'); toast(tr('Calendar file ready')); return; }
  if (k==='saveProfile'){ saveProfileForm(f); return; }
  if (k==='saveGoals'){ const fd=new FormData(f); const g={}; ['kcal','protein','carbs','fat'].forEach(x=>{ const v=Math.max(0, parseInt(fd.get(x))||0); if (v) g[x]=v; }); S.settings.goals=g; persist('settings'); closeSheet(); toast('🎯 '+tr('Goals saved')); return; }
  if (k==='saveTpl'){ const name=String(new FormData(f).get('name')||'').trim(); if (!name) return; const w=getWeek(UI.week,false);
    const days=w.days.map(l=>l.map(e=>{ const {auto, ...x}=e; return JSON.parse(JSON.stringify(x)); }));
    const T=templates(); const ex=T.find(x=>x.name.toLowerCase()===name.toLowerCase()); if (ex){ ex.days=days; ex.updated=Date.now(); } else T.unshift({id:uid('tpl'), name, days, created:Date.now()});
    if (T.length>30) T.length=30; persist('settings'); closeSheet(); toast('💾 '+tr('Template saved')); return; }
  if (k==='homeExp'){ const fd=new FormData(f); const x=pantry().find(y=>y.id===UI.expFor); if (x){ const v=String(fd.get('exp')||''); if (v) x.exp=v; else delete x.exp; persist('settings'); } closeSheet(); return; }
  if (k==='sendFb'){ const btn=f.querySelector('button[type=submit]'); const message=String(new FormData(f).get('message')||'').trim(); if (!message) return;
    btn.disabled=true; btn.innerHTML='<span class="spin"></span>';
    (async()=>{ let shot=null;
      try{ if (UI.fbShot) shot=await api.uploadPhoto(ME.id, UI.fbShot); }catch(e){}
      const ctx={ ua:navigator.userAgent.slice(0,200), device:isIOS()? 'iPhone/iPad' : /Android/i.test(navigator.userAgent)? 'Android' : /Mac/i.test(navigator.userAgent)? 'Mac' : /Win/i.test(navigator.userAgent)? 'Windows' : 'Other', lang:LANG, tab:UI.tab, w:innerWidth };
      try{ await api.sendFeedback({ kind:(UI.fb||{}).kind||'question', message, screenshot:shot, context:ctx });
        api.ai('notify', { kind:'feedback', title:fbKind((UI.fb||{}).kind||'question')+' — '+message, name:ME.name||ME.email }).catch(()=>{});
        UI.fbShot=null; toast(tr('Thanks! Message sent.')); sheetContact(); }
      catch(e){ btn.disabled=false; btn.textContent=tr('Send'); toast(tr('Couldn’t send — try again.')); } })(); return; }
  if (k==='invite'){ const btn=f.querySelector('button[type=submit]'); const email=String(new FormData(f).get('email')||'').trim().toLowerCase(); btn.disabled=true; btn.innerHTML='<span class="spin"></span>';
    api.ai('invite', { email }).then(()=>{ toast('✅ '+tr('Invite sent to')+' '+email); sheetInvites(); }).catch(e=>{ btn.disabled=false; btn.textContent=tr('Invite'); toast(inviteError(e)); }); return; }
  if (k==='askMore'){ const fd=new FormData(f); const extra=Math.max(1,Math.min(20,parseInt(fd.get('extra'))||2)); const reason=String(fd.get('reason')||'').trim();
    api.askMore(extra, reason).then(()=>{ api.ai('notify', { kind:'more', title:reason?('“'+reason+'”'):'', name:ME.name||ME.email }).catch(()=>{}); toast(tr('Request sent to the admin')); sheetInvites(); }).catch(()=>toast(tr('Couldn’t do that — try again.'))); return; }
  if (k==='setPw'){ const pw=String(new FormData(f).get('pw')||''); if (pw.length<8){ toast(tr('Use at least 8 characters')); return; }
    api.setPassword(pw).then(()=>{ ME.hasPw=true; closeSheet(); toast(tr('Password saved')); }).catch(e=>toast(/weak|short|least/i.test(String(e&&e.message))? tr('That password is too weak — try a longer one.') : tr('Couldn’t save the password — try again.'))); return; }
  if (k==='saveName'){ const name=String(new FormData(f).get('name')||'').trim(); if (!name) return; ME.name=name; api.saveName(ME.id,name).catch(()=>toast('Couldn’t save your name — try again in Settings.')); closeSheet(); }
  if (k==='saveSettings'){ const fd=new FormData(f);
    S.settings.servings=Math.max(1,parseInt(fd.get('servings'))||2); S.settings.staples=String(fd.get('staples')||''); S.settings.healthShortcut=String(fd.get('healthShortcut')||'Prep Health').trim()||'Prep Health'; S.settings.remShortcut=String(fd.get('remShortcut')||'Prep Compras').trim()||'Prep Compras';
    const lg=String(fd.get('lang')||LANG); if (lg!==LANG){ setLang(lg); }
    S.settings.lang=LANG;
    const ws=parseInt(fd.get('weekStart')); if (Number.isInteger(ws) && ws!==WS){ S.settings.weekStart=ws; if (ensureStart()){ persist('plan'); persist('grocery'); } }
    persist('settings'); closeSheet(); toast('Settings saved'); }
});

/* ============ Sign-in & boot ============ */
const signinEl=$('#signin');
function showSignin(step, email){
  UI.signinStep=step; document.body.classList.add('signed-out');
  const langs=`<p class="sub mt" data-notr><a href="#" data-a="lang" data-v="en">English</a> · <a href="#" data-a="lang" data-v="pt">Português</a></p>`;
  const google=CFG.google? `<button class="btn block mt gbtn" data-a="google"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.2 5.6c4.2-3.9 7.1-9.6 7.1-17z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.2-5.6c-2 1.4-4.7 2.3-8.7 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg> ${tr('Continue with Google')}</button>` : '';
  let h='';
  if (step==='code') h=`
    <div class="logo">🥒</div><h1>${tr('Check your email')}</h1>
    <p class="sub">${tr('We sent a sign-in email to')} <b data-notr>${esc(email)}</b>. ${tr('Type the code from it below — or tap the link in the email.')}</p>
    <form data-f="verifyCode"><input class="field mt" name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="${esc(tr('Code'))}" maxlength="10" required>
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Sign in')}</button></div></form>
    <div class="row mt"><button class="btn ghost block" data-a="signinBack">${tr('Back')}</button></div>`;
  else if (step==='codeEmail') h=`
    <div class="logo">🥒</div><h1>${tr('Sign in with a code')}</h1><p class="sub">${tr('We’ll email you a code — no password needed.')}</p>
    <form data-f="sendCode"><label class="lb">${tr('Your email')}</label><input class="field" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@example.com" value="${esc(UI.signinEmail||'')}">
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Email me a code')}</button></div></form>
    <div class="row mt"><button class="btn ghost block" data-a="signinBack">${tr('Back')}</button></div>`;
  else if (step==='request') h=`
    <div class="logo">🥒</div><h1>${tr('Ask to join')}</h1><p class="sub">${tr('Prep is invite-only for now. Tell us who you are and the admin will get back to you by email.')}</p>
    <form data-f="requestAccess"><label class="lb">${tr('Name')}</label><input class="field" name="name" maxlength="60" required autocomplete="name">
    <label class="lb">Email</label><input class="field" name="email" type="email" maxlength="200" required autocomplete="email" inputmode="email" value="${esc(UI.signinEmail||'')}">
    <label class="lb">${tr('Message (optional)')}</label><textarea class="field" name="message" maxlength="500" placeholder="${esc(tr('e.g. who told you about Prep'))}"></textarea>
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Send request')}</button></div></form>
    <div class="row mt"><button class="btn ghost block" data-a="signinBack">${tr('Back')}</button></div>`;
  else if (step==='requested') h=`
    <div class="logo">📬</div><h1>${tr('Request sent')}</h1><p class="sub">${tr('Thanks! If the admin approves it, you’ll get an email with a link to join.')}</p>
    <div class="row mt"><button class="btn ghost block" data-a="signinBack">${tr('Back')}</button></div>`;
  else h=`
    <div class="logo">🥒</div><h1>Prep</h1><p class="sub">${tr('Recipes, weekly meal plans and a grocery list that writes itself.')}</p>
    <form data-f="signinPw"><label class="lb">Email</label><input class="field" name="email" type="email" autocomplete="username" inputmode="email" required placeholder="you@example.com" value="${esc(UI.signinEmail||'')}">
    <label class="lb">${tr('Password')}</label><input class="field" name="password" type="password" autocomplete="current-password" required>
    <div class="row mt"><button class="btn primary block" type="submit">${tr('Sign in')}</button></div></form>
    <p class="sub" style="text-align:right;margin-top:8px"><a href="#" data-a="forgotPw">${tr('Forgot your password?')}</a></p>
    <div class="or"><span>${tr('or')}</span></div>
    <button class="btn block" data-a="codeMode">📧 ${tr('Sign in with an email code')}</button>
    ${google}
    <p class="note mt">🔒 ${tr('Prep is invite-only. Got an invite? Use the link in the email, or sign in with a code.')}</p>
    <p class="sub" style="text-align:center"><a href="#" data-a="askJoin">${tr('Don’t have access? Ask to join')}</a></p>
    ${langs}`;
  signinEl.innerHTML=h;
}
A.signinBack=()=>showSignin('email');
A.codeMode=()=>{ const e=$('#signin input[name=email]'); if (e && e.value) UI.signinEmail=e.value.trim().toLowerCase(); showSignin('codeEmail'); };
A.askJoin=()=>{ const e=$('#signin input[name=email]'); if (e && e.value) UI.signinEmail=e.value.trim().toLowerCase(); showSignin('request'); };
A.google=async t=>{ t.disabled=true; try{ await api.signInGoogle(); }catch(e){ t.disabled=false; toast(tr('Google sign-in isn’t available right now.')); } };
A.forgotPw=async ()=>{ const e=$('#signin input[name=email]'); const email=(e&&e.value||'').trim().toLowerCase();
  if (!email){ toast(tr('Type your email first, then tap “Forgot your password?”')); if (e) e.focus(); return; }
  try{ await api.resetPassword(email); toast(tr('If that email has an account, we sent a link to reset the password.')); }catch(err){ toast(/rate|seconds/i.test(String(err&&err.message))? tr('Too many emails — wait a minute and try again.') : tr('Something went wrong — try again.')); } };
function authError(e, k){
  const m=String(e && e.message || '');
  if (/rate|seconds|too many/i.test(m)) return tr('Too many emails — wait a minute and try again.');
  if (/signups? not allowed|not found|user not found/i.test(m)) return tr('This email doesn’t have access yet. Ask a friend for an invite, or ask to join.');
  if (/invalid login credentials/i.test(m)) return tr('Wrong email or password. Never set a password? Sign in with an email code, then create one in Settings.');
  if (/email not confirmed/i.test(m)) return tr('Open the invite email first to confirm your account.');
  if (/expired|invalid/i.test(m)) return tr('That code didn’t work — check it or request a new one.');
  return tr('Something went wrong — try again.');
}
document.addEventListener('submit', async ev=>{
  const f=ev.target; const k=f.dataset.f; if (!['sendCode','verifyCode','signinPw','requestAccess'].includes(k)) return;
  const btn=f.querySelector('button[type=submit]'); const label=btn.textContent; btn.disabled=true; btn.innerHTML='<span class="spin"></span>';
  const fd=new FormData(f);
  try{
    if (k==='sendCode'){ const email=String(fd.get('email')||'').trim().toLowerCase(); UI.signinEmail=email; await api.sendCode(email); showSignin('code', email); return; }
    if (k==='signinPw'){ const email=String(fd.get('email')||'').trim().toLowerCase(); UI.signinEmail=email; await api.signInPassword(email, String(fd.get('password')||'')); return; }
    if (k==='requestAccess'){ await api.requestAccess({ name:String(fd.get('name')||'').trim(), email:String(fd.get('email')||'').trim(), message:String(fd.get('message')||'').trim() }); showSignin('requested'); return; }
    const code=String(fd.get('code')||'').replace(/\s/g,''); await api.verifyCode(UI.signinEmail, code);
  }catch(e){
    toast(k==='requestAccess'? (String(e&&e.message||'').slice(0,140) || tr('Something went wrong — try again.')) : authError(e,k));
    btn.disabled=false; btn.textContent=label;
  }
});
async function startSession(session){
  if (!session){ ME.id=null; showSignin('email'); return; }
  if (ME.id===session.user.id) return;
  ME.id=session.user.id; ME.email=session.user.email||'';
  document.body.classList.remove('signed-out'); signinEl.innerHTML='';
  loadCache();
  if (ensureStart()) saveCache();
  render();
  await loadFromServer();
}
async function boot(){
  setLang(LANG);
  if (!window.PREP_API && (!CFG.supabaseUrl || !CFG.supabaseAnonKey)){
    document.body.classList.add('signed-out');
    signinEl.innerHTML=`<div class="logo">🥒</div><h1>Almost there</h1><p class="sub">This copy of Prep isn’t connected to its database yet. Fill in <b>config.js</b> with your Supabase URL and anon key (see the setup guide).</p>`;
    return;
  }
  try{ await api.init(); }catch(e){ signinEl.innerHTML='<p class="sub">Couldn’t load. Check your connection and reload.</p>'; document.body.classList.add('signed-out'); return; }
  const hashErr=/error_description=([^&]+)/.exec(location.hash||'') || /error_description=([^&]+)/.exec(location.search||'');
  if (hashErr){ const m=decodeURIComponent(hashErr[1].replace(/\+/g,' ')); setTimeout(()=>toast(authError({message:m})), 600); try{ history.replaceState(null,'',location.pathname); }catch(e){} }
  api.onAuth((s, e)=>{ startSession(s); if (e==='PASSWORD_RECOVERY') setTimeout(()=>sheetPassword(true), 800); });
  startSession(await api.session());
  document.addEventListener('visibilitychange', ()=>{ if (document.visibilityState==='visible' && ME.id){ loadFromServer(); } });
}
boot();
