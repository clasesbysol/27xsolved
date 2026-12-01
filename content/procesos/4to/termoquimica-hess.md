# Termoquímica — Ley de Hess
**Procesos y Operaciones Químicas · 4.º año · Teoría y ejercitación resuelta**

Guía «Procesos y Operaciones Químicas · 4.º año · Termoquímica» (10 ejercicios) y 10 ejercicios de práctica nuevos del mismo estilo. La tabla de la hoja final de la guía todavía no está cargada: se usan valores estándar habituales a 25 °C.

## Teoría

### ¿Qué es la Ley de Hess?
**Si una reacción se puede obtener sumando otras reacciones, su ΔH es la suma de los ΔH de esas reacciones.**

Funciona porque la entalpía (H) es una **función de estado**: el ΔH depende solo de dónde empieza y dónde termina la reacción, no del camino. Ir de C a CO₂ en un paso o pasando por CO libera el mismo calor.
\[
\Delta H_{\mathrm{objetivo}}=\sum(\text{los }\Delta H\text{ de las reacciones dato, ya acomodadas})
\]
- ΔH < 0: **exotérmica**, libera calor.
- ΔH > 0: **endotérmica**, absorbe calor.
- Elementos en su forma estable (O₂(g), H₂(g), N₂(g), C(grafito), Fe(s), S(rómbico)…): **ΔH°f = 0**.

### Paso a paso: qué hago con las reacciones
**Las únicas tres cosas que se le pueden hacer a una reacción dato:**

| Si a la reacción… | …al ΔH le pasa |
|---|---|
| la dejo igual | queda igual |
| la doy vuelta (invierto) | **cambia de signo** |
| la multiplico (o divido) entera por un número | se multiplica (o divide) por ese número |

**Nunca** se cambia un coeficiente suelto ni se rebalancea una reacción dato: ya viene balanceada y su ΔH corresponde a esos coeficientes. Si se multiplica, se multiplica **toda** (reactivos, productos y ΔH).

#### Paso 1 — Escribo la reacción objetivo
Es la que me piden. Tiene que estar **balanceada y con estados**. Si me piden una ΔH de formación, la objetivo es: elementos en forma estable → **1 mol** del compuesto. Si la guía me la da sin balancear, la balanceo **solo a ella**.

#### Paso 2 — Busco la sustancia guía de cada reacción dato
Para cada reacción dato elijo una sustancia que esté **en la objetivo** y que aparezca **en una sola reacción dato**. Esa sustancia decide qué hago con la reacción.
→ No uso como guía al O₂, al H₂O ni a nada que aparezca en varias reacciones dato: esas se acomodan solas al sumar.

#### Paso 3 — ¿La doy vuelta?
Miro **de qué lado** está la sustancia guía:
- en el **mismo lado** que en la objetivo → **no** la invierto;
- en el **lado contrario** → la **invierto** y le cambio el signo a ΔH.

#### Paso 4 — ¿La multiplico?
Miro **el coeficiente** de la sustancia guía:
- igual que en la objetivo → la dejo;
- distinto → multiplico **toda** la reacción (y su ΔH) por el número que lo iguala. Se puede multiplicar por ½, 3/2, etc.

#### Paso 5 — Escribo las reacciones acomodadas, una debajo de otra
El orden **no cambia el resultado**. Para que se lea fácil conviene empezar por la reacción del **primer reactivo** de la objetivo y seguir en el orden en que aparecen las sustancias.

#### Paso 6 — Sumo y armo la reacción global
- Lo que aparece **a los dos lados** se **cancela** (se tacha la cantidad que se repite).
- Lo que aparece **del mismo lado** en dos reacciones se **suma**.
- Lo que queda tiene que ser **exactamente** la reacción objetivo. Si sobra algo, revisar los pasos 3 y 4.

#### Paso 7 — Sumo los ΔH acomodados
Con su signo. Interpreto: negativo = exotérmica; positivo = endotérmica.

#### Ejemplo A — Tres reacciones dato (como los ejercicios 3c y 3d)
Calcular ΔH°f del metano con:
i) CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)  ΔH = −890,3 kJ
ii) C(grafito) + O₂(g) → CO₂(g)  ΔH = −393,5 kJ
iii) H₂(g) + ½ O₂(g) → H₂O(l)  ΔH = −285,8 kJ

**Paso 1.** Objetivo (formación: elementos → 1 mol de CH₄):
\[
\mathrm{C(grafito)+2H_2(g)\rightarrow CH_4(g)}
\]
**Pasos 2 a 4.**

| Reacción | Sustancia guía | ¿Lado? | ¿Coeficiente? | Qué hago | ΔH acomodado (kJ) |
|---|---|---|---|---|---|
| ii | C (reactivo) | reactivo en las dos → igual | 1 y 1 → igual | dejarla | −393,5 |
| iii | H₂ (reactivo) | reactivo en las dos → igual | 1 y 2 → ×2 | ×2 | 2(−285,8) = −571,6 |
| i | CH₄ (producto) | en i es reactivo → **invertir** | 1 y 1 → igual | invertir | +890,3 |

→ El O₂, el CO₂ y el H₂O no son guía: aparecen en varias reacciones y no están en la objetivo, así que se tienen que cancelar solos.

**Pasos 5 y 6.**
\[
\begin{array}{lr}
\mathrm{C(grafito)+\cancel{O_2(g)}\rightarrow \cancel{CO_2(g)}} & -393{,}5\ \mathrm{kJ}\\
\mathrm{2H_2(g)+\cancel{O_2(g)}\rightarrow \cancel{2H_2O(l)}} & -571{,}6\ \mathrm{kJ}\\
\mathrm{\cancel{CO_2(g)}+\cancel{2H_2O(l)}\rightarrow CH_4(g)+\cancel{2O_2(g)}} & +890{,}3\ \mathrm{kJ}\\ \hline
\mathrm{C(grafito)+2H_2(g)\rightarrow CH_4(g)} & -74{,}8\ \mathrm{kJ}
\end{array}
\]
→ O₂: entra 1 + 1 = 2 y sale 2 → se cancela. CO₂: sale 1 y entra 1 → se cancela. H₂O: sale 2 y entra 2 → se cancela.

**Paso 7.** ΔH°f(CH₄) = −74,8 kJ/mol. Exotérmica.

#### Ejemplo B — Dos combustiones y una transformación (como el ejercicio 4)
C(grafito) + O₂ → CO₂  ΔH = −393,5 kJ;  C(diamante) + O₂ → CO₂  ΔH = −395,4 kJ. Calcular ΔH de C(grafito) → C(diamante).
- Guía de la 1.ª: C(grafito), reactivo en las dos → la dejo.
- Guía de la 2.ª: C(diamante), en la objetivo es **producto** → la **invierto**: CO₂ → C(diamante) + O₂, ΔH = +395,4 kJ.
- Sumo: se cancelan O₂ y CO₂.
\[
\Delta H=-393{,}5+395{,}4=+1{,}9\ \mathrm{kJ}
\]
Regla rápida para estos ejercicios: **ΔH(A → B) = combustión de A − combustión de B.**

#### Ejemplo C — Con tabla de ΔH°f (como el ejercicio 2)
Si en vez de reacciones dato me dan una **tabla de entalpías de formación**, Hess se resume en una fórmula: «productos menos reactivos», cada uno por su coeficiente.
\[
\Delta H_r^\circ=\sum \nu\,\Delta H_f^\circ(\text{productos})-\sum \nu\,\Delta H_f^\circ(\text{reactivos})
\]
Combustión del etanol: primero **balanceo** (C, después H, por último O):
\[
\mathrm{C_2H_5OH(l)+3O_2(g)\rightarrow2CO_2(g)+3H_2O(l)}
\]
\[
\Delta H^\circ=[2(-393{,}5)+3(-285{,}8)]-[(-277{,}7)+3(0)]=-1366{,}7\ \mathrm{kJ}
\]
→ El O₂ vale 0 porque es un elemento en su forma estable. Con **calores de combustión** la resta va al revés: **reactivos − productos**.

## Ejercicios resueltos

Datos de ΔH°f usados (kJ/mol, 25 °C). **Si la tabla de la hoja final de la guía trae otros valores, usar los de la profe.**

| Sustancia | ΔH°f | Sustancia | ΔH°f | Sustancia | ΔH°f |
|---|---|---|---|---|---|
| H₂O(l) | −285,8 | NH₃(g) | −46,1 | CaCO₃(s) | −1206,9 |
| H₂O(g) | −241,8 | CH₄(g) | −74,8 | CaO(s) | −635,1 |
| CO₂(g) | −393,5 | HCN(g) | +135,1 | NO(g) | +90,3 |
| CO(g) | −110,5 | PbO(s) | −217,3 | C₃H₈(g) | −103,8 |
| SO₂(g) | −296,8 | PbS(s) | −100,4 | C₂H₅OH(l) | −277,7 |
| H₂S(g) | −20,6 | FeO(s) | −272,0 | C₆H₁₂O₆(s) | −1273,3 |
| Fe₂O₃(s) | −824,2 | Elementos estables | 0 | | |

### Ejercicio 1 — ¿Es una reacción de formación?
> 1) ¿Para cuál de las siguientes reacciones a 25 °C el cambio de entalpía representa un ΔH° de formación? Para las que no lo son, ¿qué cambios se necesitan para convertirlas en ecuaciones de formación?
> a. 2 Na (s) + ½ O₂ (g) → Na₂O (s)
> b. 2 K (l) + Cl₂ (g) → 2 KCl (s)
> c. C₆H₁₂O₆ (s) → 6 C (diamante) + 6 H₂ (g) + 3 O₂ (g)

#### Paso 1 — Lista de control de una reacción de formación
- ¿Hay **un solo producto** y con coeficiente **1**?
- ¿Los reactivos son **elementos** (no compuestos)?
- ¿Cada elemento está en su **forma estable a 25 °C**?
→ Si falla una sola condición, no es de formación.

#### Paso 2 — Reacción a
Un producto (Na₂O) con coeficiente 1 ✔; reactivos Na y O₂, elementos ✔; Na sólido y O₂ gas, formas estables ✔. El ½ está permitido en los reactivos.
→ **Sí es de formación.**

#### Paso 3 — Reacción b
Falla dos condiciones: forma **2 mol** de KCl y el potasio a 25 °C es **sólido** (funde a 63 °C), no líquido.
→ Corrección: divido **toda** la reacción por 2 (el coeficiente del producto tiene que ser 1) y cambio K(l) por K(s).
\[
\mathrm{K(s)+\tfrac12Cl_2(g)\rightarrow KCl(s)}
\]

#### Paso 4 — Reacción c
Está **al revés**: la glucosa es reactivo, es una descomposición. Además, el carbono está como **diamante** y la forma estable es grafito.
→ Corrección: invierto la reacción (la glucosa pasa a producto, coeficiente 1) y cambio diamante por grafito.
\[
\mathrm{6C(grafito)+6H_2(g)+3O_2(g)\rightarrow C_6H_{12}O_6(s)}
\]

### Ejercicio 2 — ΔH con entalpías de formación
> 2) Calcular la variación de entalpía de reacción estándar, a partir de las entalpías de formación estándar, de las siguientes reacciones e indicar si absorben o liberan energía calórica:
> a. 2 H₂S (g) + 3 O₂ (g) → 2 H₂O (l) + 2 SO₂ (g)
> b. Fe₂O₃ (s) 3 H₂ (g) → 3 H₂O (g) + 2 Fe (s)
> c. 2 NH₃ (g) + 2 CH₄ (g) + 3 O₂ (g) → 2 HCN (g) + 6 H₂O (l)   (ΔH°f CH₄(g) = −74,8 kJ/mol)
> d. 2 PbO (s) + 2 SO₂ (g) → 2 PbS (s) + 3 O₂ (g)

#### Paso 1 — Método
Las cuatro reacciones ya están balanceadas: **no se tocan**. Se aplica «productos menos reactivos», multiplicando cada ΔH°f por su coeficiente.
→ O₂, H₂ y Fe(s) valen 0 (elementos en forma estable). Atención al **estado del agua**: líquida −285,8; gaseosa −241,8.

#### Paso 2 — Reacción a
Productos: 2 H₂O(l) y 2 SO₂. Reactivos: 2 H₂S y 3 O₂ (este vale 0).
\[
\Delta H^\circ=[2(-285{,}8)+2(-296{,}8)]-[2(-20{,}6)+3(0)]=-1165{,}2-(-41{,}2)=-1124{,}0\ \mathrm{kJ}
\]
→ Negativo: **exotérmica, libera energía.**

#### Paso 3 — Reacción b
En la guía falta el «+» entre Fe₂O₃(s) y 3 H₂(g): los dos son reactivos. El agua es **gas**.
\[
\Delta H^\circ=[3(-241{,}8)+2(0)]-[(-824{,}2)+3(0)]=-725{,}4+824{,}2=+98{,}8\ \mathrm{kJ}
\]
→ Positivo: **endotérmica, absorbe energía.**

#### Paso 4 — Reacción c
\[
\Delta H^\circ=[2(135{,}1)+6(-285{,}8)]-[2(-46{,}1)+2(-74{,}8)+3(0)]=-1444{,}6-(-241{,}8)=-1202{,}8\ \mathrm{kJ}
\]
→ **Exotérmica.** Cuidado con el doble signo: restar −241,8 es sumar 241,8.

#### Paso 5 — Reacción d
\[
\Delta H^\circ=[2(-100{,}4)+3(0)]-[2(-217{,}3)+2(-296{,}8)]=-200{,}8-(-1028{,}2)=+827{,}4\ \mathrm{kJ}
\]
→ **Endotérmica.** (Si la tabla usa PbO rojo, −219,0, da +830,8 kJ.)

### Ejercicio 3a — Ley de Hess: óxidos de hierro
> 3) Calcular la variación de entalpía de la reacción, a partir de las reacciones termoquímicas dadas:
> a. 4 FeO (s) + O₂ (g) → 2 Fe₂O₃ (s)   ΔH = ?
>    i. 2 Fe (s) + O₂ (g) → 2 FeO (s)
>    ii. 4 Fe (s) + 3 O₂ (g) → 2 Fe₂O₃ (s)

#### Paso 1 — Reacción objetivo y datos que faltan
\[
\mathrm{4FeO(s)+O_2(g)\rightarrow2Fe_2O_3(s)}
\]
La guía no da los ΔH de i y ii. Las dos son **reacciones de formación multiplicadas por 2** (elementos → compuesto), así que salen de la tabla:
\[
\Delta H_i=2(-272{,}0)=-544{,}0\ \mathrm{kJ}\qquad \Delta H_{ii}=2(-824{,}2)=-1648{,}4\ \mathrm{kJ}
\]

#### Paso 2 — Sustancias guía
- En i, la guía es **FeO** (está en la objetivo y solo en i).
- En ii, la guía es **Fe₂O₃**.
→ No uso Fe ni O₂: aparecen en las dos reacciones dato.

#### Paso 3 — Reacción i: ¿invertir? ¿multiplicar?
FeO en la objetivo es **reactivo** y en i es **producto** → **invierto**: ΔH pasa a +544,0 kJ.
Coeficiente: en la objetivo 4, en i 2 → **multiplico por 2**: ΔH = 2(+544,0) = +1088,0 kJ.
\[
\mathrm{4FeO(s)\rightarrow4Fe(s)+2O_2(g)}\qquad +1088{,}0\ \mathrm{kJ}
\]

#### Paso 4 — Reacción ii: ¿invertir? ¿multiplicar?
Fe₂O₃ es **producto** en las dos → no se invierte. Coeficiente 2 en las dos → no se multiplica. Queda igual.
\[
\mathrm{4Fe(s)+3O_2(g)\rightarrow2Fe_2O_3(s)}\qquad -1648{,}4\ \mathrm{kJ}
\]

#### Paso 5 — Suma y reacción global
\[
\begin{array}{lr}
\mathrm{4FeO(s)\rightarrow\cancel{4Fe(s)}+2O_2(g)} & +1088{,}0\ \mathrm{kJ}\\
\mathrm{\cancel{4Fe(s)}+3O_2(g)\rightarrow2Fe_2O_3(s)} & -1648{,}4\ \mathrm{kJ}\\ \hline
\mathrm{4FeO(s)+O_2(g)\rightarrow2Fe_2O_3(s)} & -560{,}4\ \mathrm{kJ}
\end{array}
\]
→ Fe: sale 4 y entra 4 → se cancela. O₂: entran 3 y salen 2 → quedan 3 − 2 = **1 O₂ de reactivo**, como en la objetivo ✔.

#### Paso 6 — Resultado
ΔH = **−560,4 kJ**, exotérmica. Control con la tabla: 2(−824,2) − 4(−272,0) = −560,4 ✔.

### Ejercicio 3b — Ley de Hess: óxidos de fósforo
> b. P₄O₆ (s) + 2 O₂ (g) → P₄O₁₀ (s)   ΔH = ?
>    i. P₄ (s) + 3 O₂ (g) → P₄O₆ (s)  ΔH = −1640,1 kJ
>    ii. P₄ (s) + 5 O₂ (g) → P₄O₁₀ (s)  ΔH = −2940,1 kJ

#### Paso 1 — Objetivo y sustancias guía
\[
\mathrm{P_4O_6(s)+2O_2(g)\rightarrow P_4O_{10}(s)}
\]
Guía de i: **P₄O₆**. Guía de ii: **P₄O₁₀**. (P₄ y O₂ están en las dos: no sirven de guía.)

#### Paso 2 — Reacción i
P₄O₆ en la objetivo es **reactivo**; en i es **producto** → **invierto**: ΔH = +1640,1 kJ. Coeficiente 1 y 1 → no multiplico.
\[
\mathrm{P_4O_6(s)\rightarrow P_4(s)+3O_2(g)}\qquad +1640{,}1\ \mathrm{kJ}
\]

#### Paso 3 — Reacción ii
P₄O₁₀ es **producto** en las dos y con coeficiente 1 → queda igual.
\[
\mathrm{P_4(s)+5O_2(g)\rightarrow P_4O_{10}(s)}\qquad -2940{,}1\ \mathrm{kJ}
\]

#### Paso 4 — Suma
\[
\begin{array}{lr}
\mathrm{P_4O_6(s)\rightarrow\cancel{P_4(s)}+3O_2(g)} & +1640{,}1\ \mathrm{kJ}\\
\mathrm{\cancel{P_4(s)}+5O_2(g)\rightarrow P_4O_{10}(s)} & -2940{,}1\ \mathrm{kJ}\\ \hline
\mathrm{P_4O_6(s)+2O_2(g)\rightarrow P_4O_{10}(s)} & -1300{,}0\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 5 y salen 3 → quedan **2 de reactivo** ✔. ΔH = **−1300,0 kJ**, exotérmica.

### Ejercicio 3c — Ley de Hess: fluoración del etileno
> c. C₂H₄ (g) + 6 F₂ (g) → 2 CF₄ (g) + 4 HF (g)   ΔH = ?
>    i. H₂ (g) + F₂ (g) → 2 HF (g)  ΔH = −537 kJ
>    ii. C (s) + 2 F₂ (g) → CF₄ (g)  ΔH = −680 kJ
>    iii. 2 C (s) + 2 H₂ (g) → C₂H₄ (g)  ΔH = +52,3 kJ

#### Paso 1 — Objetivo y sustancias guía
\[
\mathrm{C_2H_4(g)+6F_2(g)\rightarrow2CF_4(g)+4HF(g)}
\]
Guía de i: **HF**. Guía de ii: **CF₄**. Guía de iii: **C₂H₄**.
→ F₂ no sirve de guía (está en i y en ii); C y H₂ no están en la objetivo y se tienen que cancelar.

#### Paso 2 — Reacción i
HF es **producto** en las dos → no invierto. Coeficiente: 4 en la objetivo, 2 en i → **×2**: ΔH = 2(−537) = −1074 kJ.
\[
\mathrm{2H_2(g)+2F_2(g)\rightarrow4HF(g)}\qquad -1074\ \mathrm{kJ}
\]

#### Paso 3 — Reacción ii
CF₄ es **producto** en las dos → no invierto. Coeficiente: 2 en la objetivo, 1 en ii → **×2**: ΔH = 2(−680) = −1360 kJ.
\[
\mathrm{2C(s)+4F_2(g)\rightarrow2CF_4(g)}\qquad -1360\ \mathrm{kJ}
\]

#### Paso 4 — Reacción iii
C₂H₄ en la objetivo es **reactivo**; en iii es **producto** → **invierto**: ΔH = −52,3 kJ. Coeficiente 1 y 1 → no multiplico.
\[
\mathrm{C_2H_4(g)\rightarrow2C(s)+2H_2(g)}\qquad -52{,}3\ \mathrm{kJ}
\]

#### Paso 5 — Suma (escribo primero la del primer reactivo, C₂H₄)
\[
\begin{array}{lr}
\mathrm{C_2H_4(g)\rightarrow\cancel{2C(s)}+\cancel{2H_2(g)}} & -52{,}3\ \mathrm{kJ}\\
\mathrm{\cancel{2H_2(g)}+2F_2(g)\rightarrow4HF(g)} & -1074\ \mathrm{kJ}\\
\mathrm{\cancel{2C(s)}+4F_2(g)\rightarrow2CF_4(g)} & -1360\ \mathrm{kJ}\\ \hline
\mathrm{C_2H_4(g)+6F_2(g)\rightarrow2CF_4(g)+4HF(g)} & -2486{,}3\ \mathrm{kJ}
\end{array}
\]
→ F₂: 2 + 4 = **6**, del mismo lado se suman ✔. ΔH = **−2486,3 kJ**, exotérmica.

### Ejercicio 3d — Ley de Hess: formación del diborano
> d. ΔH de formación molar estándar del B₂H₆ (g), diborano, utilizando la información de las combustiones siguientes:
>    i. 4 B (s) + 3 O₂ (g) → 2 B₂O₃ (s)  ΔH = −2509,1 kJ
>    ii. 2 H₂ (g) + O₂ (g) → 2 H₂O (l)  ΔH = −571,07 kJ
>    iii. B₂H₆ (g) + 3 O₂ (g) → B₂O₃ (s) + 3 H₂O (l)  ΔH = −2147,5 kJ

#### Paso 1 — Escribo la objetivo (no la dan)
Piden ΔH de **formación**: elementos en forma estable → **1 mol** de B₂H₆. Balanceo: 2 B y 6 H → 3 H₂.
\[
\mathrm{2B(s)+3H_2(g)\rightarrow B_2H_6(g)}
\]

#### Paso 2 — Sustancias guía
Guía de i: **B**. Guía de ii: **H₂**. Guía de iii: **B₂H₆**.
→ O₂, B₂O₃ y H₂O no están en la objetivo: se tienen que cancelar.

#### Paso 3 — Reacción i
B es **reactivo** en las dos → no invierto. Coeficiente: 2 en la objetivo, 4 en i → **×½**: ΔH = −2509,1 / 2 = −1254,55 kJ.
\[
\mathrm{2B(s)+\tfrac32O_2(g)\rightarrow B_2O_3(s)}\qquad -1254{,}55\ \mathrm{kJ}
\]

#### Paso 4 — Reacción ii
H₂ es **reactivo** en las dos → no invierto. Coeficiente: 3 en la objetivo, 2 en ii → **×3/2**: ΔH = 1,5(−571,07) = −856,61 kJ.
\[
\mathrm{3H_2(g)+\tfrac32O_2(g)\rightarrow3H_2O(l)}\qquad -856{,}61\ \mathrm{kJ}
\]

#### Paso 5 — Reacción iii
B₂H₆ en la objetivo es **producto**; en iii es **reactivo** → **invierto**: ΔH = +2147,5 kJ. Coeficiente 1 y 1 → no multiplico.
\[
\mathrm{B_2O_3(s)+3H_2O(l)\rightarrow B_2H_6(g)+3O_2(g)}\qquad +2147{,}5\ \mathrm{kJ}
\]

#### Paso 6 — Suma
\[
\begin{array}{lr}
\mathrm{2B(s)+\cancel{\tfrac32O_2(g)}\rightarrow\cancel{B_2O_3(s)}} & -1254{,}55\ \mathrm{kJ}\\
\mathrm{3H_2(g)+\cancel{\tfrac32O_2(g)}\rightarrow\cancel{3H_2O(l)}} & -856{,}61\ \mathrm{kJ}\\
\mathrm{\cancel{B_2O_3(s)}+\cancel{3H_2O(l)}\rightarrow B_2H_6(g)+\cancel{3O_2(g)}} & +2147{,}5\ \mathrm{kJ}\\ \hline
\mathrm{2B(s)+3H_2(g)\rightarrow B_2H_6(g)} & +36{,}3\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 3/2 + 3/2 = 3 y salen 3 → se cancela ✔.
ΔH°f(B₂H₆) ≈ **+36,3 kJ/mol**: positivo, el diborano es menos estable que sus elementos.

### Ejercicio 4 — Formas alotrópicas del carbono
> 4) A temperatura ambiente, los calores de combustión del grafito, del diamante y del carbono amorfo son respectivamente −94030 cal, −94480 cal y −96700 cal. a) Escribir las respectivas ecuaciones termoquímicas de combustión. b) Escribir las respectivas ecuaciones termoquímicas de transformación y calcular las respectivas entalpías de: C (diamante) en C (grafito); C (amorfo) en C (grafito) y C (amorfo) en C (diamante).

#### Paso 1 — Ecuaciones de combustión (a)
Combustión = la sustancia con O₂ da CO₂. Una por cada forma, por mol de C:
\[
\begin{array}{lr}
\mathrm{(i)\ C(grafito)+O_2(g)\rightarrow CO_2(g)} & -94\,030\ \mathrm{cal}\\
\mathrm{(ii)\ C(diamante)+O_2(g)\rightarrow CO_2(g)} & -94\,480\ \mathrm{cal}\\
\mathrm{(iii)\ C(amorfo)+O_2(g)\rightarrow CO_2(g)} & -96\,700\ \mathrm{cal}
\end{array}
\]

#### Paso 2 — Diamante → grafito
Objetivo: C(diamante) → C(grafito).
- Guía de ii: C(diamante), **reactivo** en las dos → ii queda igual.
- Guía de i: C(grafito), en la objetivo es **producto** y en i es reactivo → **invierto i**: CO₂ → C(grafito) + O₂, +94 030 cal.
\[
\begin{array}{lr}
\mathrm{C(diamante)+\cancel{O_2(g)}\rightarrow\cancel{CO_2(g)}} & -94\,480\ \mathrm{cal}\\
\mathrm{\cancel{CO_2(g)}\rightarrow C(grafito)+\cancel{O_2(g)}} & +94\,030\ \mathrm{cal}\\ \hline
\mathrm{C(diamante)\rightarrow C(grafito)} & -450\ \mathrm{cal}
\end{array}
\]

#### Paso 3 — Amorfo → grafito
Mismo razonamiento: iii queda igual (amorfo es reactivo) e i se invierte (grafito es producto).
\[
\Delta H=-96\,700+94\,030=-2670\ \mathrm{cal}\ (-11{,}17\ \mathrm{kJ})
\]

#### Paso 4 — Amorfo → diamante
iii queda igual; ii se **invierte** (diamante es producto en la objetivo).
\[
\Delta H=-96\,700+94\,480=-2220\ \mathrm{cal}\ (-9{,}29\ \mathrm{kJ})
\]

#### Paso 5 — Interpretación
→ La forma que más calor libera al quemarse tenía más energía guardada: es la **menos estable**. Orden de estabilidad: **grafito > diamante > amorfo**. Por eso el grafito es la forma de referencia (ΔH°f = 0). 1 cal = 4,184 J; diamante → grafito = −1,88 kJ.

### Ejercicio 5 — De kJ/g a kJ/mol
> 5) El metanol, el etanol y el 1-propanol son tres alcoholes comunes. Cuando se queman en el aire 1,00 g de cada uno de ellos se libera energía bajo la forma de calor: metanol (CH₃OH) −22,6 kJ, etanol (C₂H₅OH) −29,7 kJ y 1-propanol (C₃H₇OH) −33,4 kJ. Calcula la variación de entalpía de combustión de cada alcohol, expresado en kJ/mol.

#### Paso 1 — Qué conversión hago
Tengo kJ **por gramo** y quiero kJ **por mol**. Un mol pesa M gramos, entonces multiplico por la masa molar.
\[
\Delta H_c\,(\mathrm{kJ/mol})=\Delta H_c\,(\mathrm{kJ/g})\times M\,(\mathrm{g/mol})
\]

#### Paso 2 — Masas molares
C = 12,01; H = 1,008; O = 16,00.
- CH₃OH: 12,01 + 4(1,008) + 16,00 = 32,04 g/mol
- C₂H₅OH: 2(12,01) + 6(1,008) + 16,00 = 46,07 g/mol
- C₃H₇OH: 3(12,01) + 8(1,008) + 16,00 = 60,10 g/mol

#### Paso 3 — Cuentas
\[
\begin{array}{lr}
\mathrm{metanol:}\ (-22{,}6)(32{,}04) & -724\ \mathrm{kJ/mol}\\
\mathrm{etanol:}\ (-29{,}7)(46{,}07) & -1368\ \mathrm{kJ/mol}\\
\mathrm{1\text{-}propanol:}\ (-33{,}4)(60{,}10) & -2007\ \mathrm{kJ/mol}
\end{array}
\]
→ El signo se conserva: se **libera** calor. Cada CH₂ agregado suma unos −640 kJ/mol.

### Ejercicio 6 — Combustión de gas natural
> 6) Un gas natural tiene una composición de 83,0 % de metano (CH₄(g)), 11,2 % de propano (C₃H₈(g)) y 5,8 % de butano (C₄H₁₀(g)) en moles. Se quema a presión constante y en exceso de oxígeno una muestra de 385 litros de este gas a 22,6 °C y 739 Torr, ¿cuánta energía en kJ se libera en la reacción de combustión? En las condiciones de la experiencia, los ΔH son: metano −890 kJ/mol; propano −2219 kJ/mol y butano −2877 kJ/mol.

#### Paso 1 — Pasar unidades
p en atm (760 Torr = 1 atm) y T en kelvin:
\[
p=\frac{739}{760}=0{,}9724\ \mathrm{atm}\qquad T=22{,}6+273{,}15=295{,}75\ \mathrm{K}
\]

#### Paso 2 — Moles totales de gas
→ Uso gas ideal porque me dan p, V y T.
\[
n=\frac{pV}{RT}=\frac{(0{,}9724)(385)}{(0{,}08206)(295{,}75)}=15{,}43\ \mathrm{mol}
\]

#### Paso 3 — ΔH por mol de mezcla
→ Los % son **en moles**: cada mol de mezcla tiene 0,830 mol de metano, 0,112 de propano y 0,058 de butano. Multiplico cada fracción por su ΔH y sumo.
\[
\Delta H_{\mathrm{mezcla}}=0{,}830(-890)+0{,}112(-2219)+0{,}058(-2877)=-1154{,}1\ \mathrm{kJ/mol}
\]

#### Paso 4 — Energía total
\[
q=n\,\Delta H=15{,}43\times(-1154{,}1)\approx-1{,}78\times10^{4}\ \mathrm{kJ}
\]
Se liberan unos **17 800 kJ**.

### Ejercicio 7 — Combustión de la glicina
> 7) Calcular la entalpía molar de combustión de la glicina (C₂H₅O₂N (s)), una sustancia importante para la energía biológica, sabiendo que en dicha reacción se produce CO₂ (g), H₂O (l) y N₂ (g), sabiendo que la variación de entalpía estándar de formación de la glicina es −537,2 kJ/mol. (Resolver mediante Ley de Hess)

#### Paso 1 — Escribo y balanceo la objetivo
Acá **sí** hay que balancear, porque la reacción objetivo no está dada. Orden: C, después H, después N y al final O.
- 2 C → 2 CO₂
- 5 H → 5/2 H₂O
- 1 N → ½ N₂
- O a la derecha: 2(2) + 5/2 = 6,5 átomos. La glicina trae 2 → faltan 4,5 átomos = **9/4 O₂**.
\[
\mathrm{C_2H_5O_2N(s)+\tfrac94O_2(g)\rightarrow2CO_2(g)+\tfrac52H_2O(l)+\tfrac12N_2(g)}
\]

#### Paso 2 — Reacciones dato (las armo con las formaciones)
\[
\begin{array}{lr}
\mathrm{(i)\ 2C+\tfrac52H_2+O_2+\tfrac12N_2\rightarrow C_2H_5O_2N(s)} & -537{,}2\ \mathrm{kJ}\\
\mathrm{(ii)\ C(grafito)+O_2\rightarrow CO_2} & -393{,}5\ \mathrm{kJ}\\
\mathrm{(iii)\ H_2+\tfrac12O_2\rightarrow H_2O(l)} & -285{,}8\ \mathrm{kJ}
\end{array}
\]

#### Paso 3 — Acomodo cada una
- i: la glicina en la objetivo es **reactivo** → **invierto**: +537,2 kJ.
- ii: CO₂ producto en las dos; coeficiente 2 → **×2**: −787,0 kJ.
- iii: H₂O producto en las dos; coeficiente 5/2 → **×5/2**: −714,5 kJ.

#### Paso 4 — Suma
\[
\begin{array}{lr}
\mathrm{C_2H_5O_2N\rightarrow\cancel{2C}+\cancel{\tfrac52H_2}+O_2+\tfrac12N_2} & +537{,}2\ \mathrm{kJ}\\
\mathrm{\cancel{2C}+2O_2\rightarrow2CO_2} & -787{,}0\ \mathrm{kJ}\\
\mathrm{\cancel{\tfrac52H_2}+\tfrac54O_2\rightarrow\tfrac52H_2O(l)} & -714{,}5\ \mathrm{kJ}\\ \hline
\mathrm{C_2H_5O_2N+\tfrac94O_2\rightarrow2CO_2+\tfrac52H_2O(l)+\tfrac12N_2} & -964{,}3\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 2 + 5/4 = 13/4 y sale 1 → quedan **9/4 de reactivo** ✔. ΔHc = **−964,3 kJ/mol**.

### Ejercicio 8 — Energía nuclear y gas natural
> 8) a. En las centrales nucleares, la energía térmica se origina por reacciones de fisión en compuestos tales como ²³⁵U generando 3,2 × 10⁻¹¹ J/átomo. Calcular la energía máxima que puede producirse por gramo de dicho isótopo.
> b. Un gas natural con composición 74,0 % de metano, 16,2 % de propano y 9,8 % de butano en moles. Calcular el volumen de gas natural, medido a 40,0 atm de presión y a 25 °C, que se necesitan para producir igual cantidad de energía que en el ítem a.

#### Paso 1 — Átomos en 1 g de U-235
1 mol = 235 g = 6,022 × 10²³ átomos.
\[
\frac{6{,}022\times10^{23}}{235}=2{,}563\times10^{21}\ \text{átomos/g}
\]

#### Paso 2 — Energía por gramo (a)
\[
E=(3{,}2\times10^{-11})(2{,}563\times10^{21})=8{,}20\times10^{10}\ \mathrm{J}=8{,}20\times10^{7}\ \mathrm{kJ}
\]

#### Paso 3 — ΔH por mol de la nueva mezcla (b)
→ Mismo método que el ejercicio 6, con las fracciones molares nuevas y los mismos ΔH de combustión.
\[
|\Delta H_{\mathrm{mezcla}}|=0{,}740(890)+0{,}162(2219)+0{,}098(2877)=1300\ \mathrm{kJ/mol}
\]

#### Paso 4 — Moles y volumen
\[
n=\frac{8{,}20\times10^{7}}{1300}=6{,}31\times10^{4}\ \mathrm{mol}
\]
\[
V=\frac{nRT}{p}=\frac{(6{,}31\times10^{4})(0{,}08206)(298{,}15)}{40{,}0}\approx3{,}86\times10^{4}\ \mathrm{L}\approx38{,}6\ \mathrm{m^3}
\]
→ 1 g de U-235 equivale a casi 39 m³ de gas natural comprimido a 40 atm.

### Ejercicio 9 — Respiración celular
> 9) La reacción global del proceso respiratorio puede ser simplificada mediante: C₆H₁₂O₆ (s) + 6 O₂ (g) → 6 H₂O (l) + 6 CO₂ (g)
> a. Calcular la variación de entalpía del proceso respiratorio a partir de las entalpías de formación. (Resolver mediante Ley de Hess). DATO: ΔH°f C₆H₁₂O₆ (s) = −74,8 kJ/mol
> b. ¿Cuánta energía se obtiene a partir de 10 g de glucosa?
> c. Sabiendo que la entalpía de combustión de la sacarosa (C₁₂H₂₂O₁₁) es de −5643 kJ/mol, ¿se obtiene más energía al metabolizar 1 g de glucosa o 1 g de sacarosa?

#### Paso 1 — Revisar el dato
−74,8 kJ/mol es el ΔH°f del **metano** (es el mismo dato del ejercicio 2c); parece copiado por error. El de la glucosa es **−1273,3 kJ/mol**. Con −74,8 daría −4001 kJ/mol (22,2 kJ/g, más que la sacarosa por gramo), un resultado sin sentido. Se usa −1273,3; conviene consultarlo con la profe.

#### Paso 2 — Reacción: ¿hay que balancear?
Ya viene balanceada (6 C, 12 H y 18 O a cada lado) → **no se toca**.

#### Paso 3 — Hess con formaciones (a)
→ Productos menos reactivos; el O₂ vale 0.
\[
\Delta H^\circ=[6(-285{,}8)+6(-393{,}5)]-[(-1273{,}3)+6(0)]=-4075{,}8+1273{,}3=-2802{,}5\ \mathrm{kJ/mol}
\]

#### Paso 4 — 10 g de glucosa (b)
M(C₆H₁₂O₆) = 6(12,01) + 12(1,008) + 6(16,00) = 180,16 g/mol.
\[
n=\frac{10}{180{,}16}=0{,}0555\ \mathrm{mol}\qquad q=0{,}0555\times(-2802{,}5)\approx-155{,}6\ \mathrm{kJ}
\]

#### Paso 5 — Comparar por gramo (c)
→ Para comparar sustancias distintas hay que llevar las dos a **kJ por gramo** (dividir por M). M(sacarosa) = 342,30 g/mol.
\[
\text{glucosa: }\frac{2802{,}5}{180{,}16}=15{,}6\ \mathrm{kJ/g}\qquad \text{sacarosa: }\frac{5643}{342{,}30}=16{,}5\ \mathrm{kJ/g}
\]
**La sacarosa da un poco más de energía por gramo** (≈ 6 % más).

### Ejercicio 10 — Fermentación
> 10) La reacción global del proceso de fermentación es: C₆H₁₂O₆ (s) → C₂H₅OH (l) + CO₂ (g)
> a. Balancear la ecuación que representa la reacción de fermentación de la glucosa.
> b. Calcular la cantidad de etanol que se generará a partir de 1 kg de glucosa.
> c. Calcular cuánta energía se obtiene por fermentación de 1 kg de glucosa, sabiendo que la entalpía de combustión del etanol (C₂H₅OH (l)) es −1367 kJ/mol.
> d. A partir de lo calculado en el ejercicio anterior y en este, ¿cuál de los dos procesos, respiración o fermentación, es más eficiente?

#### Paso 1 — Balancear (a)
6 C a la izquierda: cada etanol lleva 2 C y cada CO₂ 1 C. Con 2 etanoles y 2 CO₂: C = 4 + 2 = 6 ✔; H = 2(6) = 12 ✔; O = 2(1) + 2(2) = 6 ✔.
\[
\mathrm{C_6H_{12}O_6(s)\rightarrow2C_2H_5OH(l)+2CO_2(g)}
\]

#### Paso 2 — Masa de etanol (b)
\[
n_{\mathrm{glucosa}}=\frac{1000}{180{,}16}=5{,}551\ \mathrm{mol}\qquad n_{\mathrm{etanol}}=2(5{,}551)=11{,}10\ \mathrm{mol}
\]
\[
m=11{,}10\times46{,}07\approx511\ \mathrm{g}
\]

#### Paso 3 — Reacciones dato para Hess (c)
\[
\begin{array}{lr}
\mathrm{(i)\ C_6H_{12}O_6+6O_2\rightarrow6CO_2+6H_2O(l)} & -2802{,}5\ \mathrm{kJ}\\
\mathrm{(ii)\ C_2H_5OH(l)+3O_2\rightarrow2CO_2+3H_2O(l)} & -1367\ \mathrm{kJ}
\end{array}
\]
- i: guía glucosa, **reactivo** en las dos → queda igual.
- ii: guía etanol; en la objetivo es **producto** → **invierto** (+1367) y el coeficiente es 2 → **×2**: +2734 kJ.

#### Paso 4 — Suma
\[
\begin{array}{lr}
\mathrm{C_6H_{12}O_6+\cancel{6O_2}\rightarrow 6CO_2+\cancel{6H_2O(l)}} & -2802{,}5\ \mathrm{kJ}\\
\mathrm{4CO_2+\cancel{6H_2O(l)}\rightarrow2C_2H_5OH(l)+\cancel{6O_2}} & +2734\ \mathrm{kJ}\\ \hline
\mathrm{C_6H_{12}O_6\rightarrow2C_2H_5OH(l)+2CO_2} & -68{,}5\ \mathrm{kJ}
\end{array}
\]
→ CO₂: salen 6 y entran 4 → quedan **2 de producto** ✔.
\[
q_{1\,\mathrm{kg}}=5{,}551\times(-68{,}5)\approx-380\ \mathrm{kJ}
\]

#### Paso 5 — Comparar (d)
\[
\text{respiración: }5{,}551\times2802{,}5\approx15\,560\ \mathrm{kJ}\qquad \text{fermentación: }\approx380\ \mathrm{kJ}
\]
**La respiración libera unas 41 veces más energía**: la fermentación deja casi toda la energía guardada en el etanol.

## Ejercicios de práctica

Diez ejercicios nuevos del mismo estilo que la guía, para practicar los mismos pasos.

### Práctica 1 — ¿Formación o no?
> Indicar cuáles de estas reacciones a 25 °C son de formación. Corregir las que no lo son.
> a. H₂ (g) + ½ O₂ (g) → H₂O (l)
> b. N₂ (g) + 3 H₂ (g) → 2 NH₃ (g)
> c. CaO (s) + CO₂ (g) → CaCO₃ (s)
> d. C (grafito) + O₂ (g) → CO₂ (g)

#### Paso 1 — Lista de control
Un solo producto con coeficiente 1; reactivos que sean elementos; cada elemento en su forma estable.

#### Paso 2 — a y d
Las dos cumplen todo: un mol de producto, a partir de elementos en forma estable.
→ **Sí son de formación.**

#### Paso 3 — b
Forma **2 mol** de NH₃. → Divido **toda** la reacción por 2:
\[
\mathrm{\tfrac12N_2(g)+\tfrac32H_2(g)\rightarrow NH_3(g)}
\]

#### Paso 4 — c
Los reactivos son **compuestos** (CaO y CO₂), no elementos. → Hay que escribirla desde Ca, C y O₂:
\[
\mathrm{Ca(s)+C(grafito)+\tfrac32O_2(g)\rightarrow CaCO_3(s)}
\]
→ Balanceo del O: CaCO₃ tiene 3 O → 3/2 O₂.

### Práctica 2 — ΔH con tabla
> Calcular ΔH° con las entalpías de formación e indicar si cada reacción es exotérmica o endotérmica:
> a. CH₄ (g) + 2 O₂ (g) → CO₂ (g) + 2 H₂O (l)
> b. CaCO₃ (s) → CaO (s) + CO₂ (g)
> c. 4 NH₃ (g) + 5 O₂ (g) → 4 NO (g) + 6 H₂O (g)

#### Paso 1 — Método
Las reacciones están balanceadas → no se tocan. Productos − reactivos, cada ΔH°f por su coeficiente; O₂ = 0.

#### Paso 2 — a
\[
\Delta H^\circ=[(-393{,}5)+2(-285{,}8)]-[(-74{,}8)+2(0)]=-890{,}3\ \mathrm{kJ}
\]
→ **Exotérmica.**

#### Paso 3 — b
\[
\Delta H^\circ=[(-635{,}1)+(-393{,}5)]-[(-1206{,}9)]=+178{,}3\ \mathrm{kJ}
\]
→ **Endotérmica**: por eso hay que calentar la piedra caliza para obtener cal.

#### Paso 4 — c
El agua es **gas** → −241,8.
\[
\Delta H^\circ=[4(90{,}3)+6(-241{,}8)]-[4(-46{,}1)+5(0)]=-1089{,}6+184{,}4=-905{,}2\ \mathrm{kJ}
\]
→ **Exotérmica.**

### Práctica 3 — Hess sin ΔH dados (como el 3a)
> Calcular ΔH de 2 CO (g) + O₂ (g) → 2 CO₂ (g) a partir de:
>    i. C (grafito) + ½ O₂ (g) → CO (g)
>    ii. C (grafito) + O₂ (g) → CO₂ (g)

#### Paso 1 — ΔH de los datos
Las dos son reacciones de **formación** de 1 mol → sus ΔH son los de la tabla: ΔHᵢ = −110,5 kJ; ΔHᵢᵢ = −393,5 kJ.

#### Paso 2 — Sustancias guía
Guía de i: **CO**. Guía de ii: **CO₂**. (C y O₂ están en las dos.)

#### Paso 3 — Reacción i
CO en la objetivo es **reactivo**; en i es **producto** → **invierto** (+110,5). Coeficiente: 2 en la objetivo, 1 en i → **×2**: +221,0 kJ.
\[
\mathrm{2CO(g)\rightarrow2C(grafito)+O_2(g)}\qquad +221{,}0\ \mathrm{kJ}
\]

#### Paso 4 — Reacción ii
CO₂ es **producto** en las dos. Coeficiente 2 contra 1 → **×2**: −787,0 kJ.
\[
\mathrm{2C(grafito)+2O_2(g)\rightarrow2CO_2(g)}\qquad -787{,}0\ \mathrm{kJ}
\]

#### Paso 5 — Suma
\[
\begin{array}{lr}
\mathrm{2CO(g)\rightarrow\cancel{2C(grafito)}+O_2(g)} & +221{,}0\ \mathrm{kJ}\\
\mathrm{\cancel{2C(grafito)}+2O_2(g)\rightarrow2CO_2(g)} & -787{,}0\ \mathrm{kJ}\\ \hline
\mathrm{2CO(g)+O_2(g)\rightarrow2CO_2(g)} & -566{,}0\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 2 y sale 1 → queda **1 de reactivo** ✔. ΔH = **−566,0 kJ**.

### Práctica 4 — Hess con una fracción
> Calcular ΔH°f del SO₃ (g): S (s) + 3/2 O₂ (g) → SO₃ (g), con:
>    i. S (s) + O₂ (g) → SO₂ (g)  ΔH = −296,8 kJ
>    ii. 2 SO₂ (g) + O₂ (g) → 2 SO₃ (g)  ΔH = −197,8 kJ

#### Paso 1 — Sustancias guía
Guía de i: **S**. Guía de ii: **SO₃**. (SO₂ y O₂ están en las dos: se acomodan solos.)

#### Paso 2 — Reacción i
S es **reactivo** en las dos, coeficiente 1 y 1 → queda igual.

#### Paso 3 — Reacción ii
SO₃ es **producto** en las dos → no invierto. Coeficiente: 1 en la objetivo, 2 en ii → **×½**: ΔH = −98,9 kJ.
\[
\mathrm{SO_2(g)+\tfrac12O_2(g)\rightarrow SO_3(g)}\qquad -98{,}9\ \mathrm{kJ}
\]

#### Paso 4 — Suma
\[
\begin{array}{lr}
\mathrm{S(s)+O_2(g)\rightarrow\cancel{SO_2(g)}} & -296{,}8\ \mathrm{kJ}\\
\mathrm{\cancel{SO_2(g)}+\tfrac12O_2(g)\rightarrow SO_3(g)} & -98{,}9\ \mathrm{kJ}\\ \hline
\mathrm{S(s)+\tfrac32O_2(g)\rightarrow SO_3(g)} & -395{,}7\ \mathrm{kJ}
\end{array}
\]
→ O₂ del mismo lado: 1 + ½ = **3/2** ✔. ΔH°f(SO₃) = **−395,7 kJ/mol**.

### Práctica 5 — Formación del acetileno (como el 3d)
> Calcular ΔH°f del C₂H₂ (g) con las combustiones:
>    i. C (grafito) + O₂ (g) → CO₂ (g)  ΔH = −393,5 kJ
>    ii. H₂ (g) + ½ O₂ (g) → H₂O (l)  ΔH = −285,8 kJ
>    iii. 2 C₂H₂ (g) + 5 O₂ (g) → 4 CO₂ (g) + 2 H₂O (l)  ΔH = −2598,8 kJ

#### Paso 1 — Objetivo
Formación: elementos estables → **1 mol** de C₂H₂.
\[
\mathrm{2C(grafito)+H_2(g)\rightarrow C_2H_2(g)}
\]

#### Paso 2 — Acomodo cada reacción
- i: guía **C**, reactivo en las dos; coeficiente 2 contra 1 → **×2**: −787,0 kJ.
- ii: guía **H₂**, reactivo en las dos; coeficiente 1 y 1 → **igual**: −285,8 kJ.
- iii: guía **C₂H₂**; en la objetivo es **producto** → **invierto** (+2598,8); coeficiente 1 contra 2 → **×½**: +1299,4 kJ.

#### Paso 3 — Suma
\[
\begin{array}{lr}
\mathrm{2C(grafito)+\cancel{2O_2(g)}\rightarrow\cancel{2CO_2(g)}} & -787{,}0\ \mathrm{kJ}\\
\mathrm{H_2(g)+\cancel{\tfrac12O_2(g)}\rightarrow\cancel{H_2O(l)}} & -285{,}8\ \mathrm{kJ}\\
\mathrm{\cancel{2CO_2(g)}+\cancel{H_2O(l)}\rightarrow C_2H_2(g)+\cancel{\tfrac52O_2(g)}} & +1299{,}4\ \mathrm{kJ}\\ \hline
\mathrm{2C(grafito)+H_2(g)\rightarrow C_2H_2(g)} & +226{,}6\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 2 + ½ = 5/2 y salen 5/2 → se cancela ✔. ΔH°f = **+226,6 kJ/mol**, endotérmica.

### Práctica 6 — Formación del propano
> Calcular ΔH°f del C₃H₈ (g) a partir de:
>    i. C₃H₈ (g) + 5 O₂ (g) → 3 CO₂ (g) + 4 H₂O (l)  ΔH = −2219,9 kJ
>    ii. C (grafito) + O₂ (g) → CO₂ (g)  ΔH = −393,5 kJ
>    iii. H₂ (g) + ½ O₂ (g) → H₂O (l)  ΔH = −285,8 kJ

#### Paso 1 — Objetivo
\[
\mathrm{3C(grafito)+4H_2(g)\rightarrow C_3H_8(g)}
\]
→ 3 C y 8 H → 4 H₂.

#### Paso 2 — Acomodo
- ii: guía **C**, reactivo en las dos; ×3 → −1180,5 kJ.
- iii: guía **H₂**, reactivo en las dos; ×4 → −1143,2 kJ.
- i: guía **C₃H₈**, en la objetivo es producto → **invierto**: +2219,9 kJ.

#### Paso 3 — Suma
\[
\begin{array}{lr}
\mathrm{3C(grafito)+\cancel{3O_2(g)}\rightarrow\cancel{3CO_2(g)}} & -1180{,}5\ \mathrm{kJ}\\
\mathrm{4H_2(g)+\cancel{2O_2(g)}\rightarrow\cancel{4H_2O(l)}} & -1143{,}2\ \mathrm{kJ}\\
\mathrm{\cancel{3CO_2(g)}+\cancel{4H_2O(l)}\rightarrow C_3H_8(g)+\cancel{5O_2(g)}} & +2219{,}9\ \mathrm{kJ}\\ \hline
\mathrm{3C(grafito)+4H_2(g)\rightarrow C_3H_8(g)} & -103{,}8\ \mathrm{kJ}
\end{array}
\]
→ O₂: 3 + 2 = 5 entran y salen 5 ✔. ΔH°f(C₃H₈) = **−103,8 kJ/mol**.

### Práctica 7 — Óxidos de nitrógeno (como el 3b)
> Calcular ΔH de 2 NO (g) + O₂ (g) → 2 NO₂ (g) con:
>    i. N₂ (g) + O₂ (g) → 2 NO (g)  ΔH = +180,6 kJ
>    ii. N₂ (g) + 2 O₂ (g) → 2 NO₂ (g)  ΔH = +66,4 kJ

#### Paso 1 — Sustancias guía
Guía de i: **NO**. Guía de ii: **NO₂**. (N₂ y O₂ están en las dos.)

#### Paso 2 — Reacción i
NO en la objetivo es **reactivo**; en i es **producto** → **invierto**: −180,6 kJ. Coeficiente 2 y 2 → no multiplico.

#### Paso 3 — Reacción ii
NO₂ **producto** en las dos, coeficiente 2 y 2 → queda igual.

#### Paso 4 — Suma
\[
\begin{array}{lr}
\mathrm{2NO(g)\rightarrow\cancel{N_2(g)}+O_2(g)} & -180{,}6\ \mathrm{kJ}\\
\mathrm{\cancel{N_2(g)}+2O_2(g)\rightarrow2NO_2(g)} & +66{,}4\ \mathrm{kJ}\\ \hline
\mathrm{2NO(g)+O_2(g)\rightarrow2NO_2(g)} & -114{,}2\ \mathrm{kJ}
\end{array}
\]
→ O₂: entran 2 y sale 1 → queda 1 de reactivo ✔. Las dos reacciones dato son endotérmicas, pero la global es **exotérmica**.

### Práctica 8 — Azufre rómbico y monoclínico (como el 4)
> Los calores de combustión del azufre rómbico y del azufre monoclínico son −296,83 kJ/mol y −297,16 kJ/mol. a) Escribir las ecuaciones de combustión. b) Calcular ΔH de S (rómbico) → S (monoclínico). c) ¿Cuál es la forma estable?

#### Paso 1 — Combustiones (a)
\[
\begin{array}{lr}
\mathrm{(i)\ S(rómbico)+O_2(g)\rightarrow SO_2(g)} & -296{,}83\ \mathrm{kJ}\\
\mathrm{(ii)\ S(monoclínico)+O_2(g)\rightarrow SO_2(g)} & -297{,}16\ \mathrm{kJ}
\end{array}
\]

#### Paso 2 — Acomodo (b)
- i: S(rómbico) es reactivo en la objetivo y en i → **igual**.
- ii: S(monoclínico) es **producto** en la objetivo → **invierto**: +297,16 kJ.
\[
\begin{array}{lr}
\mathrm{S(rómbico)+\cancel{O_2(g)}\rightarrow\cancel{SO_2(g)}} & -296{,}83\ \mathrm{kJ}\\
\mathrm{\cancel{SO_2(g)}\rightarrow S(monoclínico)+\cancel{O_2(g)}} & +297{,}16\ \mathrm{kJ}\\ \hline
\mathrm{S(rómbico)\rightarrow S(monoclínico)} & +0{,}33\ \mathrm{kJ}
\end{array}
\]

#### Paso 3 — Interpretación (c)
→ Pasar a monoclínico **absorbe** calor: el monoclínico tiene más energía. La forma estable es el **rómbico**, y por eso es la que tiene ΔH°f = 0.

### Práctica 9 — Nafta
> Al quemar 1,00 g de octano (C₈H₁₈) se liberan 47,9 kJ. a) Calcular ΔHc en kJ/mol. b) ¿Cuánto calor libera 1,00 L de octano (densidad 0,703 g/mL)?

#### Paso 1 — Masa molar
M(C₈H₁₈) = 8(12,011) + 18(1,008) = 114,23 g/mol.

#### Paso 2 — kJ/mol (a)
→ De kJ/g a kJ/mol se multiplica por M (como en el ejercicio 5). El signo es negativo porque se libera.
\[
\Delta H_c=(-47{,}9)(114{,}23)\approx-5472\ \mathrm{kJ/mol}
\]

#### Paso 3 — 1 L de octano (b)
→ Primero la masa con la densidad; después el calor por gramo.
\[
m=\rho V=(0{,}703)(1000)=703\ \mathrm{g}\qquad q=703\times(-47{,}9)\approx-3{,}37\times10^{4}\ \mathrm{kJ}
\]

### Práctica 10 — Garrafa de propano
> a) Calcular ΔHc del propano con la tabla (agua líquida). b) ¿Cuánto calor libera una garrafa de 10 kg de propano? c) ¿Qué volumen de propano, medido a 25 °C y 1 atm, hay que quemar para calentar 2,0 L de agua de 20 °C a 100 °C? (c = 4,184 J/(g·°C); densidad del agua 1 g/mL)

#### Paso 1 — Escribo y balanceo la combustión
Orden C, H, O: 3 C → 3 CO₂; 8 H → 4 H₂O; O a la derecha 6 + 4 = 10 → 5 O₂.
\[
\mathrm{C_3H_8(g)+5O_2(g)\rightarrow3CO_2(g)+4H_2O(l)}
\]

#### Paso 2 — ΔHc con la tabla (a)
\[
\Delta H_c=[3(-393{,}5)+4(-285{,}8)]-[(-103{,}8)+5(0)]=-2219{,}9\ \mathrm{kJ/mol}
\]

#### Paso 3 — Garrafa de 10 kg (b)
M(C₃H₈) = 44,10 g/mol.
\[
n=\frac{10\,000}{44{,}10}=226{,}8\ \mathrm{mol}\qquad q=226{,}8\times(-2219{,}9)\approx-5{,}03\times10^{5}\ \mathrm{kJ}
\]

#### Paso 4 — Calor que necesita el agua (c)
2,0 L = 2000 g.
\[
Q=mc\Delta T=(2000)(4{,}184)(80)=669\,440\ \mathrm{J}=669{,}4\ \mathrm{kJ}
\]

#### Paso 5 — Moles y volumen de propano
→ El calor que gana el agua es el que libera el propano (suponiendo que no hay pérdidas).
\[
n=\frac{669{,}4}{2219{,}9}=0{,}302\ \mathrm{mol}\qquad V=\frac{nRT}{p}=\frac{(0{,}302)(0{,}08206)(298{,}15)}{1}\approx7{,}4\ \mathrm{L}
\]

## Antes de entregar
- La reacción objetivo tiene que estar **balanceada y con estados**. Las reacciones dato **no se rebalancean**.
- Invertir → cambia el signo de ΔH. Multiplicar → se multiplica ΔH. Siempre la reacción **entera**.
- Al sumar, verificar que queda **exactamente** la reacción objetivo.
- Con tabla: **productos − reactivos**. Con combustiones: **reactivos − productos**.
- Elementos en forma estable: ΔH°f = 0. Diamante, K líquido a 25 °C, S monoclínico: **no**.
- Revisar con la profe: la tabla de la hoja final, el «+» que falta en 2b y el ΔH°f de la glucosa en 9a.
