---
publish: true
title: Quantificazione e matematica
created: 2026-10-06T06:42:36.084Z
modified: 2026-12-31T09:53:41.998Z
tags:
  - philosophy
  - math
---

[[Math and Quantification|English]]

La quantificazione dei fenomeni è fondamentale perché ci permette di trasformare la realtà in modelli matematici, attraverso cui è possibile fare previsioni e agire di conseguenza. I primi problemi che si presentano si riscontrano nel momento in cui si analizza la struttura matematica del concetto stesso di misurazione e ne sorgono di ulteriori nel momento in cui si cerca di applicare un modello matematico alla realtà. Questi limiti sono del tutto indipendenti dalla qualità degli strumenti.
## Limiti Formali
### Scale di Misurazione
Una scala di misurazione è una struttura matematica su cui è possibile eseguire determinate operazioni. Nel 1946 lo psicologo Stanley Smith Stevens propone una classificazione delle scale di misurazione in funzione del tipo di operazioni che possono essere eseguite su di esse. In particolare, sono distinti quattro tipi di scala[^1]:
1. **Scala nominale**: i numeri funzionano esclusivamente come etichette e l'unica operazione ammessa è stabilire l'uguaglianza o la diversità tra due elementi.
2. **Scala ordinale**: i numeri codificano un ordine di preferenza o di posizione, ma le distanze tra due elementi consecutivi non hanno significato metrico. Rispetto alla scala nominale, si aggiungono le operazioni di ordinamento.
3. **Scala di intervallo**: le differenze tra valori sono confrontabili e costanti, ma lo zero è convenzionale, quindi non ha senso calcolare rapporti diretti.
4. **Scala di rapporto**: esiste uno zero assoluto che indica l'assenza della grandezza misurata; è quindi possibile calcolare rapporti diretti tra due valori.

Molte pseudomisurazioni diffuse nelle scienze sociali e nei sondaggi nascono da un salto indebito tra queste scale: il risultato numerico è pulito, ma la sua coerenza matematica dipende da un'assunzione che il fenomeno non giustifica. Nella pratica statistica moderna il divieto di applicare certe medie o test a scale nei primi due casi è ancora oggetto di dibattito.
### Insiemi non misurabili
Un limite ancora più netto appare nella teoria della misura: assumendo l'assioma della scelta, non è possibile assegnare neanche alla retta reale una dimensione coerente a tutti i suoi sottoinsiemi se si richiede che la misura soddisfi contemporaneamente le proprietà di normalizzazione, invarianza per traslazione e additività numerabile. Il primo esempio esplicito di questa impossibilità fu costruito nel 1905 da Giuseppe Vitali[^2]. 
Per costruirlo si considera l'intervallo $[0,1)$ e si definisce una relazione di equivalenza tra due numeri reali $x$ e $y$ ponendo $x \sim y$ se e solo se la loro differenza $x-y$ è un numero razionale. Questa relazione partiziona l'intervallo in classi disgiunte. Ricorrendo all'assioma della scelta, si può costruire un insieme $V \subset [0,1)$ prendendo esattamente un elemento di ciascuna classe. Consideriamo ora l'insieme numerabile $Q = \mathbb{Q} \cap (-1,1)$ e tutte le traslazioni $V+q$ al variare di $q \in Q$:
- Due traslazioni distinte $V + q_1$ e $V + q_2$ sono disgiunte: se infatti esistessero $v_1, v_2 \in V$ tali che $v_1 + q_1 = v_2 + q_2$, si avrebbe $v_1 - v_2 = q_2 - q_1 \in \mathbb{Q}$, quindi $v_1 \sim v_2$, il che implica $v_1 = v_2$ e dunque $q_1 = q_2$.
- L'unione delle traslazioni copre l'intero intervallo $[0, 1)$ ed è contenuta in $(-1, 2)$:

$$[0, 1) \subseteq \bigcup_{q \in Q} (V + q) \subseteq (-1, 2).$$

- Se esistesse una misura $\mu$ definita su tutti i sottoinsiemi di $\mathbb{R}$, invariante per traslazione, $\sigma$-additiva e tale che $\mu([a, b)) = b - a$, allora dovrebbe valere:

$$1 \le \sum_{q \in Q} \mu(V + q) = \sum_{q \in Q} \mu(V) \le 3.$$
Questa disuguaglianza non può essere soddisfatta: se $\mu(V) = 0$, allora la somma vale 0 e la disuguaglianza è falsa, mentre se $\mu(V) > 0$, allora la somma è uguale a $+\infty$, trattandosi della somma infinita di termini positivi uguali. L'insieme $V$ è dunque non misurabile: il sistema assiomatico ZFC non permette di definire una misura che soddisfi contemporaneamente le proprietà richieste su tutto l'insieme delle parti di $\mathbb{R}$. Esiste un modello assiomatico, chiamato modello di Solovay, che permette di rendere tutti gli elementi dell'insieme delle parti di $\mathbb{R}$ misurabili: esso consiste nella rinuncia dell'assioma della scelta, a cui viene sostituito un assioma più debole, ossia la scelta dipendente, e nell'ipotesi dell'esistenza di un cardinale inaccessibile[^3].
## Limiti epistemici, dinamici e statistici
Quando si passa dal modello ai processi reali, ai vincoli formali si affiancano limiti di diversa natura.
### Rischio e incertezza secondo Knight
Nel 1921 Frank Knight distingue rischio e incertezza: il primo quando gli esiti futuri sono noti ed è possibile assegnare loro una distribuzione di probabilità attendibile; il secondo quando manca una base per assegnare tale distribuzione o, addirittura, non si conoscono tutti i possibili esiti futuri[^4]. In particolare è possibile distinguere tra incertezza parametrica, dovuta all'impossibilità di tradurre in una distribuzione di probabilità un insieme di eventi possibili e incertezza radicale, quando non è possibile nemmeno definire con certezza l’insieme degli eventi possibili.
Il problema non è più puramente matematico, ma riguarda le difficoltà di modellizzazione della realtà. 
### Assenza di valore atteso e varianza
Anche quando la distribuzione di probabilità è nota ed esatta, è possibile non avere un valore atteso o una varianza finita, come nel caso della distribuzione di Cauchy. La sua funzione di densità è data da:
$$ f(x) = \frac{1}{\pi (1+x^2)}.$$
La curva rispetta le condizioni per essere una densità di probabilità ed è addirittura liscia, tuttavia l'integrale $\int_{-\infty}^{\infty} |x|\,f(x)\,dx$ diverge, il che significa che non esistono valore atteso o varianza. Anche la legge dei grandi numeri fallisce su questa distribuzione: $\bar{X}_n = \frac{1}{n}\sum_{i=1}^{n} X_i$, ossia la media campionaria di $n$ variabili aleatorie indipendenti con distribuzione di Cauchy, ha la stessa distribuzione di una singola osservazione. Lo stesso problema vale anche nelle distribuzioni di Pareto, per cui vale $P(X > x) = (x / x_m)^{-\alpha}$, con un certo $x_m$ fissato. Il momento $k$-esimo converge solo per $k<\alpha$: ne segue che per $\alpha \leq 2$ la varianza non esiste, mentre per $\alpha \leq 1$ non esiste neanche il valore atteso. 
### Non ergodicità
Un terzo limite emerge quando si applica il valore atteso a processi che si sviluppano nel tempo. Un sistema è ergodico quando la media calcolata su un gran numero di copie parallele nello stesso istante (media d'insieme) coincide con la media calcolata lungo una singola traiettoria osservata per un tempo sufficientemente lungo (media temporale). Come messo in luce da Ole Peters in ambito economico[^5], la media d'insieme e quella temporale possono avere anche segno opposto. Si consideri ad esempio un gioco in cui al lancio di una moneta equa si guadagni il 50% con testa e si perda il 40% con croce. La media d’insieme è:
$$\mathbb{E}\!\left[\frac{W_{t+1}}{W_t}\right] = \frac{1{,}5 + 0{,}6}{2} = 1{,}05,$$
che suggerisce un guadagno atteso del 5% per turno e il valore atteso al turno $T$ è $\mathbb{E}[W_T/W_0] = (1{,}05)^T \to \infty$. Lungo la singola traiettoria di un individuo, però, i fattori si moltiplicano e il tasso medio di crescita esponenziale è governato dalla media dei logaritmi:
$$ g = \lim_{T \to \infty} \frac{1}{T} \ln\!\left(\frac{W_T}{W_0}\right) = \frac{1}{2}\ln(1{,}5) + \frac{1}{2}\ln(0{,}6) = \frac{1}{2}\ln(0{,}9) \approx -0{,}0527, $$
che corrisponde a un fattore tipico per lancio pari a $\sqrt{0,9} \approx 0,9487$, che corrisponde a una perdita di circa il 5,1% a turno. Il valore atteso tende a $+\infty$ perché pochissimi giocatori fortunati trascinano in alto la media del gruppo, mentre la quasi totalità degli stessi tende a perdere tutto il capitale.
### Caos deterministico e orizzonte di previsione
Una barriera ancora diversa compare in casi di caos deterministico: in questi casi il comportamento di un sistema è completamente determinato dalle leggi fisiche, ma il suo stato futuro è molto difficile da prevedere. Un esempio elementare è la mappa logistica studiata da Robert May nel 1976 in dinamica delle popolazioni[^6]:
$$ x_{n+1} = r\,x_n(1 - x_n), \qquad x_n \in [0, 1], \quad r \in [0, 4]. $$
Superando $r = 3$ inizia una cascata di raddoppiamenti di periodo che si accumula intorno a $r \approx 3{,}5699$, fino a diventare pienamente caotica e aperiodica per $r = 4$.
Nel caso continuo l'esempio classico è il sistema di tre equazioni differenziali ordinarie introdotto da Edward Lorenz nel 1963 come modello semplificato della convezione atmosferica[^7]:
$$ \dot{x} = \sigma(y - x), \qquad \dot{y} = x(\rho - z) - y, \qquad \dot{z} = xy - \beta z,$$
che, con i valori classici $\sigma = 10$, $\rho = 28$ e $\beta = \frac{8}{3}$ genera un attrattore particolare dalla struttura frattale. In tutte le dinamiche caotiche due traiettorie che partono da condizioni iniziali separate da un errore infinitesimale $\delta_0 >0$ divergono in modo esponenziale:
$$ \delta (t) \approx \delta _0 e ^{\lambda t}  $$
dove $\lambda>0$ è il massimo esponente di Lyapunov, che misura la velocità con cui traiettorie vicine si allontanano. Fissata una soglia di errore massima, l'orizzonte di previsione soddisfa la condizione $\delta_0 e^{\lambda t_{\max}} = \Delta$, ossia:
$$ t_{\max} \approx \frac{1}{\lambda} \ln\!\left(\frac{\Delta}{\delta_0}\right). $$
L'aspetto cruciale è la dipendenza logaritmica da $\delta_0$: per raddoppiare l'orizzonte di previsione è necessario ridurre l'errore di partenza di un fattore esponenziale. Qualsiasi rappresentazione numerica finita in virgola mobile introduce un arrotondamento che la dinamica caotica amplifica esponenzialmente fino a cancellare l'informazione iniziale della singola traiettoria. Questo non rende impossibile ogni quantificazione, in quanto le proprietà statistiche del sistema possono rimanere stabili e quantitativamente analizzabili.

## Conclusioni
La quantificazione incontra una stratificazione di vincoli formali e assiomatici nella definizione di grandezza e misura, statistici quando certe proprietà vengono meno, dinamici ed epistemici quando il tempo o l’incertezza sono fattori rilevanti. Riconoscere questi vincoli vuol dire non attribuire alla quantificazione un potere che essa non ha. 



[^1]: Stevens, S. S. (1946). On the theory of scales of measurement. *Science*, *103*(2684), 677–680. https://doi.org/10.1126/science.103.2684.677

[^2]: Vitali, G. (1905). *Sul problema della misura dei gruppi di punti di una retta*. Tipografia Gamberini e Parmeggiani.

[^3]: Solovay, R. M. (1970). A model of set-theory in which every set of reals is Lebesgue measurable. _Annals of Mathematics_, 92(1), 1–56. https://doi.org/10.2307/1970696

[^4]: Knight, F. H. (1921). *Risk, uncertainty, and profit*. Houghton Mifflin Company.

[^5]: Peters, O. (2019). The ergodicity problem in economics. *Nature Physics*, *15*, 1216–1221. https://doi.org/10.1038/s41567-019-0732-0

[^6]: May, R. M. (1976). Simple mathematical models with very complicated dynamics. *Nature*, *261*, 459–467. https://doi.org/10.1038/261459a0

[^7]: Lorenz, E. N. (1963). Deterministic nonperiodic flow. *Journal of the Atmospheric Sciences*, *20*(2), 130–141. https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2
