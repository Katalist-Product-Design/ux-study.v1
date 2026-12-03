/*
 * Ecrãs do wizard de Data Flows (Katalist), alinhados com o Katalist Design System.
 * A composição segue o ecrã "Dataflow - Step 4" do Figma do DS (1600 x 1024):
 * cabeçalho, menu, lista de data flows, título, metadados, wizard de 6 passos,
 * barra de ações e rodapé. O formulário usa os campos de configuração do DS.
 * O estudo escala o palco para caber no ecrã; os cliques ficam em coordenadas do palco.
 *
 * As 4 opções (variante interna):
 *   A  headerPill  : botão Overview na linha de metadados, antes de Application
 *   B  stepSquare  : Overview como passo 0 do wizard, ícone sem contorno
 *   C  stepRound   : Overview como passo 0 do wizard, círculo com contorno
 *   D  pillLeft    : botão Overview à esquerda dos passos (o padrão do DS)
 *
 * Cada elemento clicável tem data-el, que é o que fica registado nos cliques.
 */
(function () {
  const OPTIONS = {
    A: { key: 'A', variant: 'headerPill', design: 'Botão no cabeçalho, antes de Application' },
    B: { key: 'B', variant: 'stepSquare', design: 'Passo 0 do wizard, ícone sem contorno' },
    C: { key: 'C', variant: 'stepRound', design: 'Passo 0 do wizard, círculo com contorno' },
    D: { key: 'D', variant: 'pillLeft', design: 'Botão à esquerda do wizard' },
  };

  /* Ícones do DS (Font Awesome Classic), exportados do Figma do DS.
     Ficam embutidos para herdarem a cor do texto (currentColor). */
  const ICONS = {
    hdr_gear: ["0 0 18 18", "<path d=\"M9.00039 0.900029C9.23664 0.900029 9.45883 1.02378 9.57977 1.22909L11.1407 3.83347L14.0882 3.09378C14.3188 3.03753 14.5635 3.10503 14.7295 3.27097C14.8954 3.4369 14.9629 3.6844 14.9066 3.91222L14.167 6.8569L16.7741 8.41784C16.9766 8.53878 17.1032 8.76097 17.1032 8.99722C17.1032 9.23347 16.9795 9.45565 16.7741 9.57659L14.167 11.1403L14.9066 14.085C14.9629 14.3157 14.8954 14.5603 14.7295 14.7263C14.5635 14.8922 14.316 14.9625 14.0882 14.9063L11.1435 14.1666L9.58258 16.7738C9.46164 16.9763 9.23945 17.1028 9.0032 17.1028C8.76695 17.1028 8.54477 16.9791 8.42383 16.7738L6.86008 14.1666L3.91539 14.9063C3.68477 14.9625 3.44289 14.895 3.27414 14.7291C3.10539 14.5632 3.03789 14.3157 3.09414 14.085L3.83102 11.1403L1.22664 9.5794C1.02414 9.45565 0.900391 9.23628 0.900391 9.00003C0.900391 8.76378 1.02414 8.54159 1.22945 8.42065L3.83383 6.85972L3.09414 3.91222C3.03789 3.68159 3.10258 3.43972 3.27133 3.27097C3.44008 3.10222 3.68477 3.03753 3.91539 3.09378L6.86008 3.83065L8.42102 1.22628L8.47164 1.15315C8.5982 0.992842 8.79227 0.897217 9.00039 0.897217V0.900029ZM9.00039 4.95003C6.76445 4.95003 4.95039 6.76409 4.95039 9.00003C4.95039 11.236 6.76445 13.05 9.00039 13.05C11.2363 13.05 13.0504 11.236 13.0504 9.00003C13.0504 6.76409 11.2363 4.95003 9.00039 4.95003ZM9.00039 11.7C7.50977 11.7 6.30039 10.4907 6.30039 9.00003C6.30039 7.5094 7.50977 6.30003 9.00039 6.30003C10.491 6.30003 11.7004 7.5094 11.7004 9.00003C11.7004 10.4907 10.491 11.7 9.00039 11.7Z\" fill=\"currentColor\"/>"],
    hdr_user: ["0 0 18 18", "<path d=\"M9 8.775C10.8647 8.775 12.375 7.26469 12.375 5.4C12.375 3.53531 10.8647 2.025 9 2.025C7.13531 2.025 5.625 3.53531 5.625 5.4C5.625 7.26469 7.13531 8.775 9 8.775ZM8.16469 10.35C5.39437 10.35 3.15 12.5944 3.15 15.3647C3.15 15.8259 3.52406 16.2 3.98531 16.2H14.0147C14.4759 16.2 14.85 15.8259 14.85 15.3647C14.85 12.5944 12.6056 10.35 9.83531 10.35H8.16469Z\" fill=\"currentColor\"/>"],
    chevron_collapse: ["0 0 18 18", "<path d=\"M13.2493 8.36436C13.6008 8.71592 13.6008 9.28686 13.2493 9.63842L7.84926 15.0384C7.4977 15.39 6.92676 15.39 6.5752 15.0384C6.22363 14.6869 6.22363 14.1159 6.5752 13.7644L11.3396 8.99999L6.57801 4.23561C6.22645 3.88405 6.22645 3.31311 6.57801 2.96155C6.92957 2.60999 7.50051 2.60999 7.85207 2.96155L13.2521 8.36155L13.2493 8.36436Z\" fill=\"currentColor\"/>"],
    close: ["0 0 14 14", "<path d=\"M2.66897 2.66897L11.331 11.331\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M11.331 2.66897L2.66897 11.331\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"],
    n_home: ["0 0 16 14", "<path d=\"M15.9944 6.98633C15.9944 7.47852 15.5778 7.86406 15.1056 7.86406H14.2167L14.2361 12.2445C14.2361 12.3184 14.2306 12.3922 14.2222 12.466V12.909C14.2222 13.5133 13.725 14.0027 13.1111 14.0027H12.6667C12.6361 14.0027 12.6056 14.0027 12.575 14C12.5361 14.0027 12.4972 14.0027 12.4583 14.0027L11.5556 14H10.8889C10.275 14 9.77778 13.5105 9.77778 12.9062V12.25V10.5C9.77778 10.016 9.38055 9.625 8.88889 9.625H7.11111C6.61944 9.625 6.22222 10.016 6.22222 10.5V12.25V12.9062C6.22222 13.5105 5.725 14 5.11111 14H4.44444H3.55833C3.51667 14 3.475 13.9973 3.43333 13.9945C3.4 13.9973 3.36667 14 3.33333 14H2.88889C2.275 14 1.77778 13.5105 1.77778 12.9062V9.84375C1.77778 9.81914 1.77778 9.7918 1.78056 9.76719V7.86133H0.891667C0.391667 7.86133 0.00277778 7.47852 0.00277778 6.98359C0.00277778 6.7375 0.0861111 6.51875 0.280556 6.32734L7.4 0.21875C7.59444 0.0273438 7.81667 0 8.01111 0C8.20555 0 8.42778 0.0546875 8.59444 0.191406L15.6889 6.33008C15.9111 6.52148 16.0222 6.74023 15.9944 6.98633Z\" fill=\"currentColor\"/>"],
    n_config: ["0 0 14 14", "<path d=\"M13.5598 4.55547C13.6473 4.79336 13.5734 5.05859 13.3848 5.22813L12.2008 6.30547C12.2309 6.53242 12.2473 6.76484 12.2473 7C12.2473 7.23516 12.2309 7.46758 12.2008 7.69453L13.3848 8.77187C13.5734 8.94141 13.6473 9.20664 13.5598 9.44453C13.4395 9.76992 13.2945 10.0816 13.1277 10.3824L12.9992 10.6039C12.8188 10.9047 12.6164 11.1891 12.3949 11.457C12.2336 11.6539 11.9656 11.7195 11.725 11.643L10.202 11.159C9.83555 11.4406 9.43086 11.6758 8.99883 11.8535L8.65703 13.4148C8.60234 13.6637 8.41094 13.8605 8.15938 13.9016C7.78203 13.9645 7.39375 13.9973 6.99727 13.9973C6.60078 13.9973 6.2125 13.9645 5.83516 13.9016C5.58359 13.8605 5.39219 13.6637 5.3375 13.4148L4.9957 11.8535C4.56367 11.6758 4.15898 11.4406 3.79258 11.159L2.27227 11.6457C2.03164 11.7223 1.76367 11.6539 1.60234 11.4598C1.38086 11.1918 1.17852 10.9074 0.998047 10.6066L0.869531 10.3852C0.702734 10.0844 0.557812 9.77266 0.4375 9.44727C0.35 9.20938 0.423828 8.94414 0.6125 8.77461L1.79648 7.69727C1.76641 7.46758 1.75 7.23516 1.75 7C1.75 6.76484 1.76641 6.53242 1.79648 6.30547L0.6125 5.22813C0.423828 5.05859 0.35 4.79336 0.4375 4.55547C0.557812 4.23008 0.702734 3.91836 0.869531 3.61758L0.998047 3.39609C1.17852 3.09531 1.38086 2.81094 1.60234 2.54297C1.76367 2.34609 2.03164 2.28047 2.27227 2.35703L3.79531 2.84102C4.16172 2.55938 4.56641 2.32422 4.99844 2.14648L5.34023 0.585156C5.39492 0.336328 5.58633 0.139453 5.83789 0.0984375C6.21523 0.0328125 6.60352 0 7 0C7.39648 0 7.78477 0.0328125 8.16211 0.0957031C8.41367 0.136719 8.60508 0.333594 8.65977 0.582422L9.00156 2.14375C9.4336 2.32148 9.83828 2.55664 10.2047 2.83828L11.7277 2.3543C11.9684 2.27773 12.2363 2.34609 12.3977 2.54023C12.6191 2.8082 12.8215 3.09258 13.002 3.39336L13.1305 3.61484C13.2973 3.91562 13.4422 4.22734 13.5625 4.55273L13.5598 4.55547ZM7 9.1875C7.58016 9.1875 8.13656 8.95703 8.5468 8.5468C8.95703 8.13656 9.1875 7.58016 9.1875 7C9.1875 6.41984 8.95703 5.86344 8.5468 5.4532C8.13656 5.04297 7.58016 4.8125 7 4.8125C6.41984 4.8125 5.86344 5.04297 5.4532 5.4532C5.04297 5.86344 4.8125 6.41984 4.8125 7C4.8125 7.58016 5.04297 8.13656 5.4532 8.5468C5.86344 8.95703 6.41984 9.1875 7 9.1875Z\" fill=\"currentColor\"/>"],
    n_applications: ["0 0 14 14", "<path d=\"M1.75 0.875C0.784766 0.875 0 1.65977 0 2.625V11.375C0 12.3402 0.784766 13.125 1.75 13.125H12.25C13.2152 13.125 14 12.3402 14 11.375V2.625C14 1.65977 13.2152 0.875 12.25 0.875H1.75ZM2.625 2.625H11.375C11.859 2.625 12.25 3.01602 12.25 3.5C12.25 3.98398 11.859 4.375 11.375 4.375H2.625C2.14102 4.375 1.75 3.98398 1.75 3.5C1.75 3.01602 2.14102 2.625 2.625 2.625Z\" fill=\"currentColor\"/>"],
    n_entities: ["0 0 16 14", "<path d=\"M8.07778 1.32891L10.2556 2.14102L8 2.99414L5.74444 2.14102L7.92222 1.32891C7.97222 1.30977 8.02778 1.30977 8.08056 1.32891H8.07778ZM3.77778 2.5293V5.59727C3.74167 5.6082 3.70556 5.61914 3.66944 5.63281L1.00278 6.62812C0.4 6.85234 0 7.42383 0 8.0582V11.3176C0 11.9246 0.363889 12.4742 0.930556 12.7203L3.59722 13.8742C3.99722 14.0465 4.45 14.0465 4.85 13.8742L8 12.5098L11.1528 13.8742C11.5528 14.0465 12.0056 14.0465 12.4056 13.8742L15.0722 12.7203C15.6361 12.477 16.0028 11.9246 16.0028 11.3176V8.06094C16.0028 7.42383 15.6028 6.85508 15 6.62812L12.3333 5.63281C12.2972 5.61914 12.2611 5.6082 12.225 5.59727V2.5293C12.225 1.89219 11.825 1.32344 11.2222 1.09648L8.55556 0.101172C8.2 -0.0300781 7.80833 -0.0300781 7.45278 0.101172L4.78611 1.09648C4.17778 1.32344 3.77778 1.89492 3.77778 2.5293ZM10.8889 5.75859L8.6 6.61172V4.17266L10.8889 3.30859V5.75859ZM4.3 6.86055L6.47778 7.67266L4.22222 8.52305L1.96667 7.67266L4.14444 6.86055C4.19444 6.84141 4.25 6.84141 4.30278 6.86055H4.3ZM4.82222 12.4496V9.70156L7.11111 8.8375V11.4598L4.82222 12.4496ZM11.7 6.86055C11.75 6.84141 11.8056 6.84141 11.8583 6.86055L14.0361 7.67266L11.7778 8.52305L9.52222 7.67266L11.7 6.86055ZM14.5333 11.5172L12.3778 12.4496V9.70156L14.6667 8.8375V11.3176C14.6667 11.4051 14.6139 11.4816 14.5333 11.5172Z\" fill=\"currentColor\"/>"],
    n_dataflows_active: ["0 0 16 14", "<path d=\"M0 2.1875C0 1.46289 0.597222 0.875 1.33333 0.875H4C4.73611 0.875 5.33333 1.46289 5.33333 2.1875V2.625H10.6667V2.1875C10.6667 1.46289 11.2639 0.875 12 0.875H14.6667C15.4028 0.875 16 1.46289 16 2.1875V4.8125C16 5.53711 15.4028 6.125 14.6667 6.125H12C11.2639 6.125 10.6667 5.53711 10.6667 4.8125V4.375H5.33333V4.8125C5.33333 4.85898 5.33056 4.90547 5.325 4.94922L7.55556 7.875H10.2222C10.9583 7.875 11.5556 8.46289 11.5556 9.1875V11.8125C11.5556 12.5371 10.9583 13.125 10.2222 13.125H7.55556C6.81944 13.125 6.22222 12.5371 6.22222 11.8125V9.1875C6.22222 9.14102 6.225 9.09453 6.23056 9.05078L4 6.125H1.33333C0.597222 6.125 0 5.53711 0 4.8125V2.1875Z\" fill=\"currentColor\"/>"],
    n_orchestrations: ["0 0 16 14", "<path d=\"M5.77778 2.1875C5.77778 1.46289 6.375 0.875 7.11111 0.875H8.88889C9.625 0.875 10.2222 1.46289 10.2222 2.1875V3.9375C10.2222 4.66211 9.625 5.25 8.88889 5.25H8.66667V6.34375H12.8889C13.7472 6.34375 14.4444 7.03008 14.4444 7.875V8.75H14.6667C15.4028 8.75 16 9.33789 16 10.0625V11.8125C16 12.5371 15.4028 13.125 14.6667 13.125H12.8889C12.1528 13.125 11.5556 12.5371 11.5556 11.8125V10.0625C11.5556 9.33789 12.1528 8.75 12.8889 8.75H13.1111V7.875C13.1111 7.75469 13.0111 7.65625 12.8889 7.65625H8.66667V8.75H8.88889C9.625 8.75 10.2222 9.33789 10.2222 10.0625V11.8125C10.2222 12.5371 9.625 13.125 8.88889 13.125H7.11111C6.375 13.125 5.77778 12.5371 5.77778 11.8125V10.0625C5.77778 9.33789 6.375 8.75 7.11111 8.75H7.33333V7.65625H3.11111C2.98889 7.65625 2.88889 7.75469 2.88889 7.875V8.75H3.11111C3.84722 8.75 4.44444 9.33789 4.44444 10.0625V11.8125C4.44444 12.5371 3.84722 13.125 3.11111 13.125H1.33333C0.597222 13.125 0 12.5371 0 11.8125V10.0625C0 9.33789 0.597222 8.75 1.33333 8.75H1.55556V7.875C1.55556 7.03008 2.25278 6.34375 3.11111 6.34375H7.33333V5.25H7.11111C6.375 5.25 5.77778 4.66211 5.77778 3.9375V2.1875Z\" fill=\"currentColor\"/>"],
    n_monitoring: ["0 0 14 14", "<path d=\"M0.875 0.875C1.35898 0.875 1.75 1.26602 1.75 1.75V10.9375C1.75 11.1781 1.94687 11.375 2.1875 11.375H13.125C13.609 11.375 14 11.766 14 12.25C14 12.734 13.609 13.125 13.125 13.125H2.1875C0.978906 13.125 0 12.1461 0 10.9375V1.75C0 1.26602 0.391016 0.875 0.875 0.875ZM4.375 6.125C4.85898 6.125 5.25 6.51602 5.25 7V8.75C5.25 9.23398 4.85898 9.625 4.375 9.625C3.89102 9.625 3.5 9.23398 3.5 8.75V7C3.5 6.51602 3.89102 6.125 4.375 6.125ZM7.875 4.375V8.75C7.875 9.23398 7.48398 9.625 7 9.625C6.51602 9.625 6.125 9.23398 6.125 8.75V4.375C6.125 3.89102 6.51602 3.5 7 3.5C7.48398 3.5 7.875 3.89102 7.875 4.375ZM9.625 5.25C10.109 5.25 10.5 5.64102 10.5 6.125V8.75C10.5 9.23398 10.109 9.625 9.625 9.625C9.14102 9.625 8.75 9.23398 8.75 8.75V6.125C8.75 5.64102 9.14102 5.25 9.625 5.25ZM13.125 2.625V8.75C13.125 9.23398 12.734 9.625 12.25 9.625C11.766 9.625 11.375 9.23398 11.375 8.75V2.625C11.375 2.14102 11.766 1.75 12.25 1.75C12.734 1.75 13.125 2.14102 13.125 2.625Z\" fill=\"currentColor\"/>"],
    n_admin: ["0 0 14 14", "<path d=\"M9.625 7C9.625 7.60703 9.59219 8.19219 9.53477 8.75H4.46797C4.40781 8.19219 4.37773 7.60703 4.37773 7C4.37773 6.39297 4.41055 5.80781 4.46797 5.25H9.53477C9.59492 5.80781 9.625 6.39297 9.625 7ZM10.4125 5.25H13.7785C13.9234 5.81055 14 6.3957 14 7C14 7.6043 13.9234 8.18945 13.7785 8.75H10.4125C10.4699 8.18672 10.5 7.60156 10.5 7C10.5 6.39844 10.4699 5.81328 10.4125 5.25ZM13.4914 4.375H10.3004C10.027 2.62773 9.48555 1.16484 8.78828 0.229687C10.9293 0.795703 12.6711 2.34883 13.4887 4.375H13.4914ZM9.41445 4.375H4.58555C4.75234 3.37969 5.00938 2.49922 5.32383 1.78555C5.61094 1.14023 5.93086 0.672656 6.23984 0.377344C6.54609 0.0875 6.80039 0 7 0C7.19961 0 7.45391 0.0875 7.76016 0.377344C8.06914 0.672656 8.38906 1.14023 8.67617 1.78555C8.99336 2.49648 9.24766 3.37695 9.41445 4.375ZM3.69961 4.375H0.508594C1.32891 2.34883 3.06797 0.795703 5.21172 0.229687C4.51445 1.16484 3.97305 2.62773 3.69961 4.375ZM0.221484 5.25H3.5875C3.53008 5.81328 3.5 6.39844 3.5 7C3.5 7.60156 3.53008 8.18672 3.5875 8.75H0.221484C0.0765625 8.18945 0 7.6043 0 7C0 6.3957 0.0765625 5.81055 0.221484 5.25ZM5.32383 12.2117C5.00664 11.5008 4.75234 10.6203 4.58555 9.625H9.41445C9.24766 10.6203 8.99062 11.5008 8.67617 12.2117C8.38906 12.857 8.06914 13.3246 7.76016 13.6199C7.45391 13.9125 7.19961 14 7 14C6.80039 14 6.54609 13.9125 6.23984 13.6227C5.93086 13.3273 5.61094 12.8598 5.32383 12.2145V12.2117ZM3.69961 9.625C3.97305 11.3723 4.51445 12.8352 5.21172 13.7703C3.06797 13.2043 1.32891 11.6512 0.508594 9.625H3.69961ZM13.4914 9.625C12.6711 11.6512 10.932 13.2043 8.79102 13.7703C9.48828 12.8352 10.027 11.3723 10.3031 9.625H13.4941H13.4914Z\" fill=\"currentColor\"/>"],
    n_users: ["0 0 16 14", "<path d=\"M3.6 0C4.13043 0 4.63914 0.230468 5.01421 0.640704C5.38929 1.05094 5.6 1.60734 5.6 2.1875C5.6 2.76766 5.38929 3.32406 5.01421 3.7343C4.63914 4.14453 4.13043 4.375 3.6 4.375C3.06957 4.375 2.56086 4.14453 2.18579 3.7343C1.81071 3.32406 1.6 2.76766 1.6 2.1875C1.6 1.60734 1.81071 1.05094 2.18579 0.640704C2.56086 0.230468 3.06957 0 3.6 0ZM12.8 0C13.3304 0 13.8391 0.230468 14.2142 0.640704C14.5893 1.05094 14.8 1.60734 14.8 2.1875C14.8 2.76766 14.5893 3.32406 14.2142 3.7343C13.8391 4.14453 13.3304 4.375 12.8 4.375C12.2696 4.375 11.7609 4.14453 11.3858 3.7343C11.0107 3.32406 10.8 2.76766 10.8 2.1875C10.8 1.60734 11.0107 1.05094 11.3858 0.640704C11.7609 0.230468 12.2696 0 12.8 0ZM0 8.16758C0 6.55703 1.195 5.25 2.6675 5.25H3.735C4.1325 5.25 4.51 5.3457 4.85 5.51523C4.8175 5.71211 4.8025 5.91719 4.8025 6.125C4.8025 7.16953 5.2225 8.10742 5.885 8.75C5.88 8.75 5.875 8.75 5.8675 8.75H0.5325C0.24 8.75 0 8.4875 0 8.16758ZM10.1325 8.75C10.1275 8.75 10.1225 8.75 10.115 8.75C10.78 8.10742 11.1975 7.16953 11.1975 6.125C11.1975 5.91719 11.18 5.71484 11.15 5.51523C11.49 5.34297 11.8675 5.25 12.265 5.25H13.3325C14.805 5.25 16 6.55703 16 8.16758C16 8.49023 15.76 8.75 15.4675 8.75H10.135H10.1325ZM5.6 6.125C5.6 5.42881 5.85286 4.76113 6.30294 4.26884C6.75303 3.77656 7.36348 3.5 8 3.5C8.63652 3.5 9.24697 3.77656 9.69706 4.26884C10.1471 4.76113 10.4 5.42881 10.4 6.125C10.4 6.82119 10.1471 7.48887 9.69706 7.98116C9.24697 8.47344 8.63652 8.75 8 8.75C7.36348 8.75 6.75303 8.47344 6.30294 7.98116C5.85286 7.48887 5.6 6.82119 5.6 6.125ZM3.2 13.2699C3.2 11.2574 4.6925 9.625 6.5325 9.625H9.465C11.3075 9.625 12.8 11.2574 12.8 13.2699C12.8 13.6719 12.5025 14 12.1325 14H3.865C3.4975 14 3.1975 13.6746 3.1975 13.2699H3.2Z\" fill=\"currentColor\"/>"],
    n_alerts: ["0 0 14 14", "<path d=\"M7 0.875C7.38828 0.875 7.74648 1.08008 7.94336 1.41641L13.8496 11.4789C14.0492 11.818 14.0492 12.2363 13.8551 12.5754C13.6609 12.9145 13.2973 13.125 12.9063 13.125H1.09375C0.702734 13.125 0.339063 12.9145 0.144922 12.5754C-0.0492187 12.2363 -0.0464844 11.8152 0.150391 11.4789L6.05664 1.41641C6.25352 1.08008 6.61172 0.875 7 0.875ZM7 4.375C6.63633 4.375 6.34375 4.66758 6.34375 5.03125V8.09375C6.34375 8.45742 6.63633 8.75 7 8.75C7.36367 8.75 7.65625 8.45742 7.65625 8.09375V5.03125C7.65625 4.66758 7.36367 4.375 7 4.375ZM7.875 10.5C7.875 10.2679 7.78281 10.0454 7.61872 9.88128C7.45462 9.71719 7.23206 9.625 7 9.625C6.76794 9.625 6.54538 9.71719 6.38128 9.88128C6.21719 10.0454 6.125 10.2679 6.125 10.5C6.125 10.7321 6.21719 10.9546 6.38128 11.1187C6.54538 11.2828 6.76794 11.375 7 11.375C7.23206 11.375 7.45462 11.2828 7.61872 11.1187C7.78281 10.9546 7.875 10.7321 7.875 10.5Z\" fill=\"currentColor\"/>"],
    n_releases: ["0 0 12 14", "<path d=\"M1.71429 0.875C0.76875 0.875 0 1.65977 0 2.625V11.375C0 12.3402 0.76875 13.125 1.71429 13.125H7.71429V10.0625C7.71429 9.33789 8.29018 8.75 9 8.75H12V2.625C12 1.65977 11.2312 0.875 10.2857 0.875H1.71429ZM12 9.625H10.7866H9C8.76429 9.625 8.57143 9.82187 8.57143 10.0625V11.8863V13.125L9.42857 12.25L11.1429 10.5L12 9.625Z\" fill=\"currentColor\"/>"],
    arrow_right: ["0 0 18 18", "<path d=\"M15.9356 9.63563C16.2872 9.28406 16.2872 8.71312 15.9356 8.36156L11.4356 3.86156C11.0841 3.51 10.5131 3.51 10.1616 3.86156C9.81 4.21312 9.81 4.78406 10.1616 5.13563L13.1259 8.1H2.7C2.20219 8.1 1.8 8.50219 1.8 9C1.8 9.49781 2.20219 9.9 2.7 9.9H13.1259L10.1616 12.8644C9.81 13.2159 9.81 13.7869 10.1616 14.1384C10.5131 14.49 11.0841 14.49 11.4356 14.1384L15.9356 9.63844V9.63563Z\" fill=\"currentColor\"/>"],
    ov_dark: ["0 0 14 14", "<path d=\"M7 14C10.8664 14 14 10.8664 14 7C14 3.13359 10.8664 0 7 0C3.13359 0 0 3.13359 0 7C0 10.8664 3.13359 14 7 14ZM6.125 4.375C6.125 3.89102 6.51602 3.5 7 3.5C7.48398 3.5 7.875 3.89102 7.875 4.375C7.875 4.85898 7.48398 5.25 7 5.25C6.51602 5.25 6.125 4.85898 6.125 4.375ZM5.90625 6.125H7.21875C7.58242 6.125 7.875 6.41758 7.875 6.78125V9.1875H8.09375C8.45742 9.1875 8.75 9.48008 8.75 9.84375C8.75 10.2074 8.45742 10.5 8.09375 10.5H5.90625C5.54258 10.5 5.25 10.2074 5.25 9.84375C5.25 9.48008 5.54258 9.1875 5.90625 9.1875H6.5625V7.4375H5.90625C5.54258 7.4375 5.25 7.14492 5.25 6.78125C5.25 6.41758 5.54258 6.125 5.90625 6.125Z\" fill=\"currentColor\"/>"],
    check: ["0 0 16 16", "<path d=\"M13.27 3.3525C13.6275 3.6125 13.7075 4.1125 13.4475 4.47L7.0475 13.27C6.91 13.46 6.6975 13.5775 6.4625 13.5975C6.2275 13.6175 6 13.53 5.835 13.365L2.635 10.165C2.3225 9.8525 2.3225 9.345 2.635 9.0325C2.9475 8.72 3.455 8.72 3.7675 9.0325L6.305 11.57L12.155 3.5275C12.415 3.17 12.915 3.09 13.2725 3.35L13.27 3.3525Z\" fill=\"currentColor\"/>"],
    lock: ["0 0 16 16", "<path d=\"M6.4 4V5.6H9.6V4C9.6 3.1175 8.8825 2.4 8 2.4C7.1175 2.4 6.4 3.1175 6.4 4ZM4.8 5.6V4C4.8 2.2325 6.2325 0.8 8 0.8C9.7675 0.8 11.2 2.2325 11.2 4V5.6C12.0825 5.6 12.8 6.3175 12.8 7.2V12.8C12.8 13.6825 12.0825 14.4 11.2 14.4H4.8C3.9175 14.4 3.2 13.6825 3.2 12.8V7.2C3.2 6.3175 3.9175 5.6 4.8 5.6Z\" fill=\"currentColor\"/>"],
    edit: ["0 0 18 18", "<path d=\"M15.0637 2.41031C14.4478 1.79437 13.4522 1.79437 12.8362 2.41031L12.15 3.09656L14.9034 5.85L15.5897 5.16375C16.2056 4.54781 16.2056 3.55219 15.5897 2.93625L15.0637 2.41031ZM6.64875 8.59781C6.47719 8.76937 6.345 8.98031 6.26906 9.21375L5.43656 11.7112C5.355 11.9531 5.41969 12.2203 5.59969 12.4031C5.77969 12.5859 6.04687 12.6478 6.29156 12.5662L8.78906 11.7337C9.01969 11.6578 9.23062 11.5256 9.405 11.3541L13.95 6.80344L11.1966 4.05L6.64875 8.59781ZM4.5 3.6C3.00938 3.6 1.8 4.80937 1.8 6.3V13.5C1.8 14.9906 3.00938 16.2 4.5 16.2H11.7C13.1906 16.2 14.4 14.9906 14.4 13.5V10.8C14.4 10.3022 13.9978 9.9 13.5 9.9C13.0022 9.9 12.6 10.3022 12.6 10.8V13.5C12.6 13.9978 12.1978 14.4 11.7 14.4H4.5C4.00219 14.4 3.6 13.9978 3.6 13.5V6.3C3.6 5.80219 4.00219 5.4 4.5 5.4H7.2C7.69781 5.4 8.1 4.99781 8.1 4.5C8.1 4.00219 7.69781 3.6 7.2 3.6H4.5Z\" fill=\"currentColor\"/>"],
  };

  // ícone no tamanho do Figma; w e h mudam a escala quando preciso
  function ic(name, w, h, cls) {
    const [vb, paths] = ICONS[name];
    const d = vb.split(' ').map(Number);
    return `<svg class="k-ic${cls ? ' ' + cls : ''}" width="${w || d[2]}" height="${h || d[3]}" viewBox="${vb}" aria-hidden="true">${paths}</svg>`;
  }

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const chev = '<svg class="k-chev" width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true"><path d="M10 1L5.5 5L1 1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---------- cabeçalho, menu, lista e rodapé (iguais em todas as opções) ---------- */

  function topBar() {
    return `
      <div class="abs k-top"></div>
      <div class="abs k-tb k-burger" data-el="menu" style="left:24px;top:15px;width:40px;height:40px"><span class="k-ham"><i></i><i></i><i></i></span></div>
      <div class="abs" data-el="logo" style="left:80px;top:22px;width:106px;height:25px">
        <img alt="" class="k-img" src="assets/logo-text.svg" style="left:30.774px;top:4.18px;width:75.226px;height:16.643px">
        <img alt="" class="k-img" src="assets/logo-mark.svg" style="left:0;top:0;width:24.038px;height:24.998px">
      </div>
      <div class="abs k-tb" data-el="header-settings" style="left:1499px;top:19px;width:32px;height:32px">${ic('hdr_gear')}</div>
      <div class="abs k-tb round" data-el="header-profile" style="left:1539px;top:19px;width:32px;height:32px">${ic('hdr_user')}</div>`;
  }

  const navHead = (label, icon, el, gap) =>
    `<div class="k-nh" data-el="${el}" style="gap:${gap}px">${ic(icon)}<p>${label}</p></div>`;
  const navItem = (label, icon, el, on) =>
    `<div class="k-ni${on ? ' on' : ''}" data-el="${el}">${ic(icon)}<p>${label}</p></div>`;

  function menu() {
    return `
      <nav class="abs k-menu" style="left:36px;top:88px">
        ${navHead('Home', 'n_home', 'nav-home', 8)}
        <div class="k-ng">
          ${navHead('Configuration', 'n_config', 'nav-configuration', 9)}
          <div class="k-nl">
            ${navItem('Applications', 'n_applications', 'nav-config-applications')}
            ${navItem('Entities', 'n_entities', 'nav-config-entities')}
            ${navItem('Data Flows', 'n_dataflows_active', 'nav-config-dataflows', true)}
            ${navItem('Orchestrations', 'n_orchestrations', 'nav-config-orchestrations')}
          </div>
        </div>
        <div class="k-ng">
          ${navHead('Monitoring', 'n_monitoring', 'nav-monitoring', 9)}
          <div class="k-nl">
            ${navItem('Entities', 'n_entities', 'nav-mon-entities')}
            ${navItem('Data Flows', 'n_dataflows_active', 'nav-mon-dataflows')}
            ${navItem('Orchestrations', 'n_orchestrations', 'nav-mon-orchestrations')}
          </div>
        </div>
        <div class="k-ng">
          ${navHead('Administration', 'n_admin', 'nav-administration', 9)}
          <div class="k-nl">
            ${navItem('Users', 'n_users', 'nav-admin-users')}
            ${navItem('Alerts/Notifications', 'n_alerts', 'nav-admin-alerts')}
            ${navItem('Releases', 'n_releases', 'nav-admin-releases')}
          </div>
        </div>
      </nav>`;
  }

  const record = (label, top, on) =>
    `<div class="abs k-rec${on ? ' on' : ''}" data-el="list-${slug(label)}" style="left:279px;top:${top}px"><p>${label}</p></div>`;

  function frame() {
    return `
      ${topBar()}
      ${menu()}
      <div class="abs k-vl" style="left:254px;top:68px;height:956px"></div>
      <div class="abs k-vl" style="left:518px;top:68px;height:916px"></div>
      <div class="abs k-hl" style="left:255px;top:172px;width:1321px"></div>
      <p class="abs k-h1" style="left:279px;top:100px">Data Flows</p>
      <div class="abs k-ko" data-el="list-collapse" style="left:488px;top:90px">${ic('chevron_collapse', 18, 18, 'flip')}</div>
      ${record('Party To AS400', 192, true)}
      ${record('Party To Shopify', 238)}
      ${record('Item to Claires', 284)}
      <p class="abs k-h1" data-el="title" style="left:543px;top:100px">Party To AS400</p>
      <div class="abs k-ko" data-el="close" style="left:1551px;top:91px">${ic('close')}</div>
      <div class="abs k-al" style="left:543px;top:924px;width:1033px"></div>
      <div class="abs k-fl" style="left:255px;top:985px;width:1345px"></div>
      <p class="abs k-foot" style="left:279px;top:998px;color:rgba(10,10,10,.6)">Server Time: 2026-05-12 23:40:50 UTC +1</p>
      <p class="abs k-foot" style="left:1421px;top:998px">Katalist app version: 1.0.0</p>`;
  }

  /* ---------- botão Overview (A e D) ---------- */

  const ovButton = (on) =>
    `<div class="k-ovb${on ? ' on' : ''}" data-el="target">${ic('ov_dark')}<p>Overview</p></div>`;

  /* ---------- linha de metadados por baixo do título ---------- */

  const metaTexts = `
      <p style="white-space:pre"><b>Application:</b>  AS400 Chicago • Version 1.0.0</p>
      <p><b>Connector:</b> AS400 FTP</p>
      <p><b>Entity:</b> Party</p>
      <p><b>Direction:</b> Outbound</p>`;

  function meta(opt, ov) {
    if (opt.variant !== 'headerPill') {
      return `<div class="abs k-meta" data-el="meta" style="left:543px;top:137px">${metaTexts}</div>`;
    }
    // A: o botão fica na linha dos metadados, centrado com o texto (que fica no mesmo sítio das outras opções)
    return `<div class="abs k-meta" style="left:543px;top:126px;height:32px">${ovButton(ov)}<span class="k-sep"></span><div class="k-meta" data-el="meta">${metaTexts}</div></div>`;
  }

  /* ---------- wizard (estado "Not started" do DS) ---------- */

  const STEPS = [
    { n: 1, label: 'Connector', kind: 'req' },
    { n: 2, label: 'Pre-Execution', kind: 'opt' },
    { n: 3, label: 'Filters', kind: 'opt' },
    { n: 4, label: 'Mapping Scope', kind: 'req' },
    { n: 5, label: 'Mapping Rules', kind: 'lock' },
    { n: 6, label: 'Post-Execution', kind: 'opt' },
  ];

  function step(s, i, activeN) {
    const st = s.n === activeN ? 'sel' : s.kind;
    const last = i === STEPS.length - 1;
    const dot = st === 'lock' ? ic('lock') : s.n;
    const tip = st === 'lock' ? '<span class="k-tip">Complete Mapping Scope first</span>' : '';
    return `
      <div class="k-step" data-el="step-${s.n}-${slug(s.label)}">
        <div class="k-wrow"><i class="k-wl l${i === 0 ? ' off' : ''}"></i><div class="k-dot is-${st}">${dot}</div><i class="k-wl r${last ? ' off' : ''}"></i></div>
        <p class="k-cap is-${st}">${s.label}</p>${tip}
      </div>`;
  }

  const steps = (activeN) => `<div class="k-wz">${STEPS.map((s, i) => step(s, i, activeN)).join('')}</div>`;

  function wizard(opt, ov) {
    const activeN = ov ? 0 : 1; // na página Overview nenhum passo está aberto
    const v = opt.variant;
    let lead = '';
    if (v === 'pillLeft') lead = ovButton(ov);
    if (v === 'stepSquare' || v === 'stepRound') {
      const dot = v === 'stepSquare'
        ? `<div class="k-dot k-ov0 sq${ov ? ' on' : ''}">${ov ? ic('ov_dark') : ic('ov_dark', 22, 22)}</div>` // ícone de 22 px como no design original; selecionado é igual ao C
        : `<div class="k-dot k-ov0 rd${ov ? ' on' : ''}">${ic('ov_dark')}</div>`;
      lead = `<div class="k-step k-ovstep" data-el="target"><div class="k-wrow">${dot}</div><p class="k-cap${ov ? ' is-sel' : ''}">Overview</p></div>`;
    }
    const gap = v === 'pillLeft' ? 20 : 0;
    return `<div class="abs k-wzrow" style="left:543px;top:192px;width:1033px;gap:${gap}px">${lead}${steps(activeN)}</div>`;
  }

  /* ---------- campos de configuração do DS (passo Connector) ---------- */

  const label = (t, req) => `<p class="k-lbl">${t}${req ? ' <span class="k-req">*</span>' : ''}</p>`;
  const text = (t, ph, el, req) =>
    `<div class="k-f">${label(t, req)}<label class="k-in" data-el="${el}"><input type="text" placeholder="${ph}" autocomplete="off" spellcheck="false"></label></div>`;
  const off = (t, ph, el) =>
    `<div class="k-f is-off">${label(t)}<div class="k-in" data-el="${el}"><p class="ph">${ph}</p></div></div>`;
  const dd = (t, val, el, req, placeholder) =>
    `<div class="k-f">${label(t, req)}<div class="k-in k-dd${placeholder ? '' : ' filled'}" data-el="${el}"><p>${val}</p>${chev}</div></div>`;
  const tog = (t, el, isOff) =>
    `<div class="k-f${isOff ? ' is-off' : ''}">${label(t)}<div class="k-tgf"><div class="k-tg" data-el="${el}" data-toggle role="switch" aria-checked="false"></div></div></div>`;
  const empty = '<div></div>';

  const section = (title, body) => `
      <div class="k-sec">
        <div class="k-sech" data-el="section-${slug(title)}"><p>${title}</p><i class="k-rule"></i><span class="k-caret">${chev}</span></div>
        <div class="k-grid">${body}</div>
      </div>`;

  function connectorBody() {
    return `
      <div class="abs k-thumb" data-el="scrollbar" id="kt-thumb" style="left:1587px;top:300px"></div>
      <div class="abs k-form" id="kt-form" style="left:543px;top:274px;width:1033px;height:650px">
        ${section('Location', text('File Path', 'Enter File Path', 'field-file-path', true) + empty)}
        ${section('Format',
          dd('File Type', 'Select File Type', 'field-file-type', true, true) +
          off('CSV Delimiter', 'Enter CSV Delimiter', 'field-csv-delimiter') +
          dd('Compression Format', 'None', 'field-compression-format') +
          off('Compressed File Mask', 'Enter Compressed File Mask', 'field-compressed-file-mask') +
          dd('File Encoding', 'UTF-8', 'field-file-encoding') +
          tog('Use File Extension', 'toggle-use-file-extension'))}
        ${section('Processing',
          text('File Name Pattern', 'Enter File Name Pattern', 'field-file-name-pattern', true) +
          dd('Files Processing Mode', 'All', 'field-files-processing-mode') +
          dd('After Processing', 'None', 'field-after-processing') +
          off('Archive Path', 'Enter Archive Path', 'field-archive-path') +
          tog('File Error Handling', 'toggle-file-error-handling') +
          tog('Generate Error File', 'toggle-generate-error-file', true) +
          tog('Error On Empty File', 'toggle-error-on-empty-file') +
          tog('Fail On Missing File', 'toggle-fail-on-missing-file'))}
        ${section('Encryption', dd('Encryption Method', 'None', 'field-encryption-method') + empty)}
        <div style="height:24px;flex-shrink:0"></div>
      </div>
      <div class="abs k-btn k-sec2" data-el="back" style="left:543px;top:936px">${ic('arrow_right', 18, 18, 'flip')}<p>Overview</p></div>
      <div class="abs k-btn k-pri" data-el="continue" style="left:1406px;top:936px;width:170px"><p>Continue</p>${ic('arrow_right')}</div>`;
  }

  /* ---------- página Overview (informação do data flow) ---------- */

  // valores guardados: texto simples ou etiqueta, na mesma altura do campo (36 px) para nada mudar de sítio entre editar e ver
  const kv = (k, v, el) => `<div class="k-kv" data-el="${el}">${label(k)}<div class="k-val">${v.startsWith('<') ? v : `<p>${v}</p>`}</div></div>`;
  const badge = '<span class="k-badge">Disable</span>';
  const tag = (v) => `<span class="k-tag">${v}</span>`;

  function overviewBody() {
    return `
      <div class="abs k-form" data-el="overview-info" style="left:543px;top:274px;width:1033px;height:650px">
        <div class="k-sec">
          <div class="k-sech" data-el="section-dataflow-information"><p>Dataflow Information</p><i class="k-rule"></i><span class="k-caret">${chev}</span></div>
          <div class="k-grid k-grid3">
            ${kv('Entity ID', '55', 'info-entity-id')}${kv('Name', 'Party To AS400', 'info-name')}${kv('Status', badge, 'info-status')}
            ${kv('Direction', 'Outbound', 'info-direction')}${kv('Entity', 'Party', 'info-entity')}${kv('Application', 'AS400 Chicago • Version 1.0.0', 'info-application')}
            ${kv('Connector', 'AS400 FTP', 'info-connector')}${kv('Description', '—', 'info-description')}${kv('Transport Only', tag('No'), 'info-transport')}
            ${kv('Created At', '2026-04-27 18:01:16', 'info-created-at')}${kv('Updated At', '2026-04-27 18:01:16', 'info-updated-at')}<div></div>
            ${kv('Created by', 'rafael.silva@katalist.com', 'info-created-by')}${kv('Updated by', 'rafael.silva@katalist.com', 'info-updated-by')}<div></div>
          </div>
        </div>
      </div>
      <div class="abs k-acts" style="left:543px;top:936px;width:1033px">
        <div class="k-btn k-sec2" data-el="edit">${ic('edit')}<p>Edit</p></div>
        <div class="k-btn k-pri" data-el="setup" style="width:170px"><p>Setup</p>${ic('arrow_right')}</div>
      </div>`;
  }

  /* ---------- ecrã completo ---------- */

  function render(optKey, page) {
    const opt = OPTIONS[optKey];
    const ov = page === 'overview';
    return `<div class="kt-stage" data-option="${optKey}" data-page="${page}" data-el="background">
      ${frame()}
      ${meta(opt, ov)}
      ${wizard(opt, ov)}
      ${ov ? overviewBody() : connectorBody()}
    </div>`;
  }

  // liga os comportamentos básicos do ecrã (scroll do formulário, toggles)
  function wire(stageEl) {
    const form = stageEl.querySelector('#kt-form');
    const thumb = stageEl.querySelector('#kt-thumb');
    if (form && thumb) {
      const top0 = 300, track = 912 - 181 - top0;
      form.addEventListener('scroll', () => {
        const max = form.scrollHeight - form.clientHeight;
        const p = max > 0 ? form.scrollTop / max : 0;
        thumb.style.top = (top0 + p * track) + 'px';
      });
    }
    stageEl.querySelectorAll('[data-toggle]').forEach((t) => {
      t.addEventListener('click', () => {
        if (t.closest('.is-off')) return;
        t.setAttribute('aria-checked', t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      });
    });
  }

  window.KT = { OPTIONS, render, wire };
})();
