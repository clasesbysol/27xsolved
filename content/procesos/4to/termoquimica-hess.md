# Termoquímica — Ley de Hess
**Procesos y Operaciones Químicas · 4.º año · Teoría y ejercitación resuelta**

Fuente principal: guía «Procesos y Operaciones Químicas · 4.º año · Termoquímica» (2 páginas, 10 ejercicios). La guía remite a una tabla de datos de la hoja final que todavía no está cargada: se usan valores estándar habituales a 25 °C (ver la tabla de la sección 5). Si la tabla de la profesora trae otros valores, los resultados cambian en pocas unidades de kJ; el procedimiento es el mismo.

## Teoría

### 1. Dónde estamos: de ΔU a ΔH
En la Unidad 4 vimos el primer principio: la energía interna cambia por calor y por trabajo.
\[
\Delta U=q+w
\]
A **volumen constante** (bomba calorimétrica) no hay trabajo de expansión, y el calor medido es directamente ΔU:
\[
q_V=\Delta U
\]
Pero casi todas las reacciones ocurren a **presión constante** (recipiente abierto). Para no descontar el trabajo de expansión cada vez se define una nueva función de estado, la **entalpía**:
\[
H=U+pV
\]
A presión constante, con solo trabajo de expansión:
\[
q_p=\Delta H
\]
- ΔH < 0: la reacción **libera** calor → **exotérmica**.
- ΔH > 0: la reacción **absorbe** calor → **endotérmica**.

### 2. Relación entre ΔH y ΔU
Sólidos y líquidos casi no cambian de volumen; los gases sí. Con gases ideales, pΔV = Δn(gas)·RT:
\[
\Delta H=\Delta U+\Delta n_{\mathrm{gas}}RT
\]
Δn(gas) = moles de gases productos − moles de gases reactivos.

**Ejemplo:** combustión de metano a 25 °C, con agua líquida.
\[
\mathrm{CH_4(g)+2O_2(g)\rightarrow CO_2(g)+2H_2O(l)}\qquad \Delta H=-890\ \mathrm{kJ}
\]
\[
\Delta n_{\mathrm{gas}}=1-3=-2
\]
\[
\Delta U=\Delta H-\Delta n_{\mathrm{gas}}RT=-890-(-2)(8{,}314\times10^{-3})(298{,}15)\approx-885\ \mathrm{kJ}
\]
La diferencia es chica pero existe: el sistema se contrae y el entorno le hace trabajo.

**La idea clave de toda la unidad:** U y H son **funciones de estado**. Su variación depende solo del estado inicial y del final, no del camino. El calor q y el trabajo w no lo son. Esta sola propiedad justifica la ley de Hess.

### 3. Entalpía estándar de formación
**Estado estándar:** gases a 1 bar (en muchas tablas 1 atm), solutos 1 M, sólidos y líquidos puros en su forma más estable. Las tablas se dan normalmente a 25 °C (298,15 K).

La **entalpía estándar de formación** (ΔH°f) es el ΔH de la reacción en la que se forma **1 mol** de un compuesto **a partir de sus elementos** en su **estado estándar**. Hay que verificar tres condiciones:
- **Un solo producto, con coeficiente 1.** En los reactivos se admiten fracciones.
- **Los reactivos son elementos**, no compuestos.
- **Cada elemento en su forma más estable a 25 °C:** C(grafito) y no diamante; O₂(g) y no O₃; Na(s), K(s), Hg(l), Br₂(l), I₂(s), H₂(g), N₂(g), Cl₂(g).

Consecuencia: **ΔH°f de un elemento en su estado estándar es cero.** ΔH°f[O₂(g)] = 0 y ΔH°f[C(grafito)] = 0, pero ΔH°f[C(diamante)] = +1,9 kJ/mol.

### 4. ΔH de reacción con una tabla de formación
«Productos menos reactivos», multiplicando cada valor por su coeficiente:
\[
\Delta H_r^\circ=\sum_{\text{productos}}\nu_i\,\Delta H_{f,i}^\circ-\sum_{\text{reactivos}}\nu_i\,\Delta H_{f,i}^\circ
\]
**¿Por qué funciona?** Es la ley de Hess: imaginamos que los reactivos se descomponen en sus elementos (−ΔH°f de cada reactivo) y que esos elementos forman los productos (+ΔH°f de cada producto). Como H es función de estado, el camino imaginario da lo mismo que el real.

**Errores típicos:** olvidar el coeficiente; restar al revés; usar ΔH°f del agua líquida cuando es vapor; poner un valor distinto de cero para O₂, H₂ o Fe(s).

### 5. Tabla de datos usada en esta unidad
Valores estándar a 25 °C. **Reemplazar por los de la hoja final de la guía si difieren.**

| Sustancia | ΔH°f (kJ/mol) | Sustancia | ΔH°f (kJ/mol) |
|---|---|---|---|
| H₂O(l) | −285,8 | NH₃(g) | −46,1 |
| H₂O(g) | −241,8 | CH₄(g) | −74,8 (dato de la guía) |
| CO₂(g) | −393,5 | HCN(g) | +135,1 |
| SO₂(g) | −296,8 | PbO(s) | −217,3 |
| H₂S(g) | −20,6 | PbS(s) | −100,4 |
| Fe₂O₃(s) | −824,2 | C₂H₅OH(l) | −277,7 |
| FeO(s) | −272,0 | C₆H₁₂O₆(s) | −1273,3 |
| O₂, H₂, N₂, Fe(s), C(grafito) | 0 | | |

### 6. Ley de Hess
**Si una reacción puede expresarse como la suma de varias reacciones parciales, su variación de entalpía es la suma de las variaciones de entalpía de esas reacciones parciales.**
\[
\Delta H_{\mathrm{global}}=\sum_i c_i\,\Delta H_i
\]
Los factores cᵢ son las multiplicaciones o inversiones aplicadas a cada ecuación.

| Operación sobre la ecuación | Operación sobre ΔH |
|---|---|
| Dejarla igual | Conservar su valor |
| Invertirla | Cambiar el signo |
| Multiplicar todos los coeficientes | Multiplicar ΔH por el mismo número |
| Dividir todos los coeficientes | Dividir ΔH por el mismo número |
| Sumar ecuaciones y cancelar especies repetidas | Sumar los ΔH ya ajustados |

**Método paso a paso:**
- Escribir la **reacción objetivo**.
- Buscar en las reacciones dato cada especie que aparezca **una sola vez**: esas guían la manipulación.
- Si la especie está del lado equivocado → **invertir**. Si el coeficiente no coincide → **multiplicar**.
- Sumar todo y verificar que se cancelan los intermediarios y queda exactamente la reacción objetivo.
- Sumar los ΔH ajustados.

### 7. Ejemplo clave: C → CO → CO₂
\[
\mathrm{C(s)+O_2(g)\rightarrow CO_2(g)}\qquad \Delta H_1^\circ=-393{,}5\ \mathrm{kJ}
\]
\[
\mathrm{CO(g)+\tfrac12O_2(g)\rightarrow CO_2(g)}\qquad \Delta H_2^\circ=-283{,}0\ \mathrm{kJ}
\]
Para obtener C(s) + ½O₂(g) → CO(g) se deja la primera y se invierte la segunda:
\[
\Delta H^\circ=-393{,}5+283{,}0=-110{,}5\ \mathrm{kJ/mol}
\]
Camino directo hasta CO₂: −393,5 kJ. Camino en dos pasos: −110,5 + (−283,0) = −393,5 kJ. **El mismo calor.** Así se calcula una reacción que no se puede medir directamente (al quemar C siempre se forma algo de CO₂).

### 8. ΔH con calores de combustión
Si los datos son calores de combustión, el orden se invierte, porque las combustiones de los productos se usan «al revés»:
\[
\Delta H_r=\sum_{\text{reactivos}}\nu_i\,\Delta H_{c,i}-\sum_{\text{productos}}\nu_i\,\Delta H_{c,i}
\]

### 9. Calor de una cantidad concreta
ΔH en kJ/mol es una propiedad de la reacción. Para saber cuánto calor sale en un caso concreto se multiplica por los moles que reaccionan:
\[
q=n\,\Delta H\qquad n=\frac{m}{M}\qquad n=\frac{pV}{RT}
\]
En una mezcla de combustibles, ΔH por mol de mezcla es el promedio ponderado con las **fracciones molares**.

### 10. Hacia la Unidad 5 y la Unidad 6
- Hess suma cambios de entalpía porque H es función de estado. La entropía (Unidad 5) y Gibbs (Unidad 6) también lo son, y sus cambios de reacción se calculan con el mismo esquema «productos menos reactivos».
- **Diferencia importante:** para H solo se tabulan valores relativos (ΔH°f, con los elementos en cero). Para S, el **tercer principio** fija un cero absoluto y se tabulan entropías absolutas S°, que **no** son cero para los elementos (se desarrolla en la Unidad 6).
- Con ΔH (esta unidad) y ΔS se obtiene ΔG = ΔH − TΔS, el criterio de espontaneidad.

## Ejercicios resueltos

### Ejercicio 1 — ¿Es una reacción de formación?
> 1) ¿Para cuál de las siguientes reacciones a 25 °C el cambio de entalpía representa un ΔH° de formación? Para las que no lo son, ¿qué cambios se necesitan para convertirlas en ecuaciones de formación?
> a. 2 Na (s) + ½ O₂ (g) → Na₂O (s)
> b. 2 K (l) + Cl₂ (g) → 2 KCl (s)
> c. C₆H₁₂O₆ (s) → 6 C (diamante) + 6 H₂ (g) + 3 O₂ (g)

**a) Sí es de formación.** Un mol de Na₂O a partir de elementos en su forma estable (Na sólido, O₂ gaseoso). El ½ en un reactivo está permitido.

**b) No.** Tiene dos errores: el potasio a 25 °C es **sólido** (funde a 63 °C) y se forman **2 mol** de KCl. Corrección: dividir por 2 y cambiar el estado.
\[
\mathrm{K(s)+\tfrac12Cl_2(g)\rightarrow KCl(s)}
\]

**c) No.** Está **escrita al revés** (es una descomposición) y el carbono figura como **diamante**, cuando la forma estable es grafito. Corrección:
\[
\mathrm{6C(grafito)+6H_2(g)+3O_2(g)\rightarrow C_6H_{12}O_6(s)}
\]

### Ejercicio 2 — ΔH con entalpías de formación
> 2) Calcular la variación de entalpía de reacción estándar, a partir de las entalpías de formación estándar, de las siguientes reacciones e indicar si absorben o liberan energía calórica:
> a. 2 H₂S (g) + 3 O₂ (g) → 2 H₂O (l) + 2 SO₂ (g)
> b. Fe₂O₃ (s) 3 H₂ (g) → 3 H₂O (g) + 2 Fe (s)
> c. 2 NH₃ (g) + 2 CH₄ (g) + 3 O₂ (g) → 2 HCN (g) + 6 H₂O (l)   (ΔH°f CH₄(g) = −74,8 kJ/mol)
> d. 2 PbO (s) + 2 SO₂ (g) → 2 PbS (s) + 3 O₂ (g)

**a)**
\[
\Delta H^\circ=[2(-285{,}8)+2(-296{,}8)]-[2(-20{,}6)+3(0)]=-1165{,}2+41{,}2
\]
\[
\Delta H^\circ=-1124{,}0\ \mathrm{kJ}
\]
**Exotérmica: libera energía.**

**b)** En la guía falta el «+» entre Fe₂O₃(s) y 3 H₂(g). El agua es **gaseosa**: usar −241,8 y no −285,8.
\[
\Delta H^\circ=[3(-241{,}8)+2(0)]-[(-824{,}2)+3(0)]
\]
\[
\Delta H^\circ=+98{,}8\ \mathrm{kJ}
\]
**Endotérmica: absorbe energía.**

**c)**
\[
\Delta H^\circ=[2(135{,}1)+6(-285{,}8)]-[2(-46{,}1)+2(-74{,}8)+0]=-1444{,}6+241{,}8
\]
\[
\Delta H^\circ=-1202{,}8\ \mathrm{kJ}
\]
**Exotérmica.**

**d)**
\[
\Delta H^\circ=[2(-100{,}4)+0]-[2(-217{,}3)+2(-296{,}8)]=-200{,}8+1028{,}2
\]
\[
\Delta H^\circ=+827{,}4\ \mathrm{kJ}
\]
**Endotérmica.** Si la tabla usa PbO rojo (−219,0 kJ/mol), da +830,8 kJ.

### Ejercicio 3 — Ley de Hess
> 3) Calcular la variación de entalpía de la reacción, a partir de las reacciones termoquímicas dadas:
> a. 4 FeO (s) + O₂ (g) → 2 Fe₂O₃ (s)   ΔH = ?
>    i. 2 Fe (s) + O₂ (g) → 2 FeO (s)
>    ii. 4 Fe (s) + 3 O₂ (g) → 2 Fe₂O₃ (s)
> b. P₄O₆ (s) + 2 O₂ (g) → P₄O₁₀ (s)
>    i. P₄ (s) + 3 O₂ (g) → P₄O₆ (s)  ΔH = −1640,1 kJ
>    ii. P₄ (s) + 5 O₂ (g) → P₄O₁₀ (s)  ΔH = −2940,1 kJ
> c. C₂H₄ (g) + 6 F₂ (g) → 2 CF₄ (g) + 4 HF (g)
>    i. H₂ (g) + F₂ (g) → 2 HF (g)  ΔH = −537 kJ
>    ii. C (s) + 2 F₂ (g) → CF₄ (g)  ΔH = −680 kJ
>    iii. 2 C (s) + 2 H₂ (g) → C₂H₄ (g)  ΔH = +52,3 kJ
> d. ΔH de formación molar estándar del B₂H₆ (g), diborano, utilizando las combustiones:
>    i. 4 B (s) + 3 O₂ (g) → 2 B₂O₃ (s)  ΔH = −2509,1 kJ
>    ii. 2 H₂ (g) + O₂ (g) → 2 H₂O (l)  ΔH = −571,07 kJ
>    iii. B₂H₆ (g) + 3 O₂ (g) → B₂O₃ (s) + 3 H₂O (l)  ΔH = −2147,5 kJ

**a) Óxidos de hierro.** La guía no da los ΔH de i y ii: son reacciones de formación multiplicadas por 2, así que salen de la tabla.
\[
\Delta H_i=2(-272{,}0)=-544{,}0\ \mathrm{kJ}\qquad \Delta H_{ii}=2(-824{,}2)=-1648{,}4\ \mathrm{kJ}
\]
FeO tiene que ser **reactivo** con coeficiente 4 → invertir i y multiplicar por 2. Fe₂O₃ ya está bien en ii → dejarla.
\[
\mathrm{4FeO(s)\rightarrow4Fe(s)+2O_2(g)}\qquad +1088{,}0\ \mathrm{kJ}
\]
\[
\mathrm{4Fe(s)+3O_2(g)\rightarrow2Fe_2O_3(s)}\qquad -1648{,}4\ \mathrm{kJ}
\]
Se cancelan 4 Fe y 2 de los 3 O₂:
\[
\Delta H=+1088{,}0-1648{,}4=-560{,}4\ \mathrm{kJ}
\]
Comprobación con la tabla: 2(−824,2) − 4(−272,0) = −560,4 kJ ✔.

**b) Óxidos de fósforo.** P₄O₆ debe ser reactivo → invertir i. P₄O₁₀ ya es producto → dejar ii.
\[
\mathrm{P_4O_6(s)\rightarrow P_4(s)+3O_2(g)}\qquad +1640{,}1\ \mathrm{kJ}
\]
\[
\mathrm{P_4(s)+5O_2(g)\rightarrow P_4O_{10}(s)}\qquad -2940{,}1\ \mathrm{kJ}
\]
Se cancelan P₄ y 3 O₂; quedan 2 O₂ a la izquierda.
\[
\Delta H=-1300{,}0\ \mathrm{kJ}
\]

**c) Fluoración del etileno.**

| Especie guía | Dónde está | Qué se hace | ΔH ajustado (kJ) |
|---|---|---|---|
| 4 HF (producto) | i, como 2 HF | i × 2 | −1074 |
| 2 CF₄ (producto) | ii, como 1 CF₄ | ii × 2 | −1360 |
| C₂H₄ (reactivo) | iii, como producto | invertir iii | −52,3 |

\[
\mathrm{2H_2+2F_2\rightarrow4HF}\qquad \mathrm{2C+4F_2\rightarrow2CF_4}\qquad \mathrm{C_2H_4\rightarrow2C+2H_2}
\]
Se cancelan 2 C y 2 H₂; F₂: 2 + 4 = 6 ✔.
\[
\Delta H=-1074-1360-52{,}3=-2486{,}3\ \mathrm{kJ}
\]

**d) Formación del diborano.** Reacción objetivo:
\[
\mathrm{2B(s)+3H_2(g)\rightarrow B_2H_6(g)}
\]

| Especie guía | Qué se hace | ΔH ajustado (kJ) |
|---|---|---|
| 2 B (reactivo) | i × ½ | −1254,55 |
| 3 H₂ (reactivo) | ii × 3/2 | −856,61 |
| B₂H₆ (producto) | invertir iii | +2147,5 |

\[
\mathrm{2B+\tfrac32O_2\rightarrow B_2O_3}\qquad \mathrm{3H_2+\tfrac32O_2\rightarrow3H_2O}\qquad \mathrm{B_2O_3+3H_2O\rightarrow B_2H_6+3O_2}
\]
Se cancelan B₂O₃, 3 H₂O y los 3 O₂ (3/2 + 3/2).
\[
\Delta H_f^\circ(\mathrm{B_2H_6})=-1254{,}55-856{,}61+2147{,}5\approx+36{,}3\ \mathrm{kJ/mol}
\]
Es **positivo**: el diborano es menos estable que sus elementos (compuesto endotérmico, muy reactivo).

### Ejercicio 4 — Formas alotrópicas del carbono
> 4) A temperatura ambiente, los calores de combustión del grafito, del diamante y del carbono amorfo son respectivamente −94030 cal, −94480 cal y −96700 cal. a) Escribir las respectivas ecuaciones termoquímicas de combustión. b) Escribir las respectivas ecuaciones termoquímicas de transformación y calcular las respectivas entalpías de: C (diamante) en C (grafito); C (amorfo) en C (grafito) y C (amorfo) en C (diamante).

**a) Combustiones** (por mol de C):
\[
\mathrm{C(grafito)+O_2(g)\rightarrow CO_2(g)}\qquad \Delta H=-94\,030\ \mathrm{cal}
\]
\[
\mathrm{C(diamante)+O_2(g)\rightarrow CO_2(g)}\qquad \Delta H=-94\,480\ \mathrm{cal}
\]
\[
\mathrm{C(amorfo)+O_2(g)\rightarrow CO_2(g)}\qquad \Delta H=-96\,700\ \mathrm{cal}
\]
**b) Transformaciones.** Siempre: combustión de la forma inicial **menos** combustión de la forma final (la segunda se invierte). 1 cal = 4,184 J.
\[
\mathrm{C(diamante)\rightarrow C(grafito)}\qquad \Delta H=-94\,480-(-94\,030)=-450\ \mathrm{cal}\ (-1{,}88\ \mathrm{kJ})
\]
\[
\mathrm{C(amorfo)\rightarrow C(grafito)}\qquad \Delta H=-96\,700-(-94\,030)=-2670\ \mathrm{cal}\ (-11{,}17\ \mathrm{kJ})
\]
\[
\mathrm{C(amorfo)\rightarrow C(diamante)}\qquad \Delta H=-96\,700-(-94\,480)=-2220\ \mathrm{cal}\ (-9{,}29\ \mathrm{kJ})
\]
**Interpretación:** la forma que más calor libera al quemarse tenía más energía guardada, es decir, es menos estable. Estabilidad: grafito > diamante > amorfo. Por eso el grafito es el estado de referencia. El diamante no se convierte en grafito en la práctica porque ΔH indica hacia dónde puede ir la reacción, no a qué velocidad.

### Ejercicio 5 — De kJ/g a kJ/mol
> 5) El metanol, el etanol y el 1-propanol son tres alcoholes comunes. Cuando se queman en el aire 1,00 g de cada uno de ellos se libera energía bajo la forma de calor: metanol (CH₃OH) −22,6 kJ, etanol (C₂H₅OH) −29,7 kJ y 1-propanol (C₃H₇OH) −33,4 kJ. Calcula la variación de entalpía de combustión de cada alcohol, expresado en kJ/mol.

\[
\Delta H_c\,(\mathrm{kJ/mol})=\Delta H_c\,(\mathrm{kJ/g})\times M\,(\mathrm{g/mol})
\]

| Alcohol | M (g/mol) | kJ/g | ΔHc (kJ/mol) |
|---|---|---|---|
| Metanol CH₃OH | 32,04 | −22,6 | **−724** |
| Etanol C₂H₅OH | 46,07 | −29,7 | **−1368** |
| 1-propanol C₃H₇OH | 60,10 | −33,4 | **−2007** |

Cada CH₂ agregado suma aproximadamente −640 kJ/mol.

### Ejercicio 6 — Combustión de gas natural
> 6) Un gas natural tiene una composición de 83,0 % de metano (CH₄(g)), 11,2 % de propano (C₃H₈(g)) y 5,8 % de butano (C₄H₁₀(g)) en moles. Se quema a presión constante y en exceso de oxígeno una muestra de 385 litros de este gas a 22,6 °C y 739 Torr, ¿cuánta energía en kJ se libera en la reacción de combustión? En las condiciones de la experiencia, los ΔH son: metano −890 kJ/mol; propano −2219 kJ/mol y butano −2877 kJ/mol.

**Paso 1: moles totales** (gas ideal).
\[
p=\frac{739}{760}=0{,}9724\ \mathrm{atm}\qquad T=22{,}6+273{,}15=295{,}75\ \mathrm{K}
\]
\[
n=\frac{pV}{RT}=\frac{(0{,}9724)(385)}{(0{,}08206)(295{,}75)}=15{,}43\ \mathrm{mol}
\]
**Paso 2: calor por mol de mezcla** (promedio con fracciones molares).
\[
\Delta H_{\mathrm{mezcla}}=0{,}830(-890)+0{,}112(-2219)+0{,}058(-2877)=-1154{,}1\ \mathrm{kJ/mol}
\]
**Paso 3: energía total.**
\[
q=15{,}43\times(-1154{,}1)\approx-1{,}78\times10^{4}\ \mathrm{kJ}
\]
Se liberan unos **17 800 kJ**.

### Ejercicio 7 — Combustión de la glicina
> 7) Calcular la entalpía molar de combustión de la glicina (C₂H₅O₂N (s)), una sustancia importante para la energía biológica, sabiendo que en dicha reacción se produce CO₂ (g), H₂O (l) y N₂ (g), sabiendo que la variación de entalpía estándar de formación de la glicina es −537,2 kJ/mol. (Resolver mediante Ley de Hess)

**Balanceo.** 2 C → 2 CO₂; 5 H → 5/2 H₂O; 1 N → ½ N₂. Oxígeno a la derecha: 4 + 5/2 = 6,5 átomos; la glicina aporta 2, faltan 4,5 → 9/4 O₂.
\[
\mathrm{C_2H_5O_2N(s)+\tfrac94O_2(g)\rightarrow2CO_2(g)+\tfrac52H_2O(l)+\tfrac12N_2(g)}
\]
**Hess:** descomponer la glicina en sus elementos y formar los productos.

| Reacción | ΔH (kJ) |
|---|---|
| C₂H₅O₂N → 2 C + 5/2 H₂ + O₂ + ½ N₂ (formación invertida) | +537,2 |
| 2 C + 2 O₂ → 2 CO₂ | 2(−393,5) = −787,0 |
| 5/2 H₂ + 5/4 O₂ → 5/2 H₂O(l) | 2,5(−285,8) = −714,5 |

\[
\Delta H_c=+537{,}2-787{,}0-714{,}5=-964{,}3\ \mathrm{kJ/mol}
\]
Control del O₂ consumido: 2 + 5/4 − 1 = 9/4 ✔.

### Ejercicio 8 — Energía nuclear y gas natural
> 8) a. En las centrales nucleares, la energía térmica se origina por reacciones de fisión en compuestos tales como ²³⁵U generando 3,2 × 10⁻¹¹ J/átomo. Calcular la energía máxima que puede producirse por gramo de dicho isótopo.
> b. Un gas natural con composición 74,0 % de metano, 16,2 % de propano y 9,8 % de butano en moles. Calcular el volumen de gas natural, medido a 40,0 atm de presión y a 25 °C, que se necesitan para producir igual cantidad de energía que en el ítem a.

**a)**
\[
\text{átomos por gramo}=\frac{6{,}022\times10^{23}}{235}=2{,}563\times10^{21}
\]
\[
E=(3{,}2\times10^{-11})(2{,}563\times10^{21})\approx8{,}20\times10^{10}\ \mathrm{J/g}=8{,}20\times10^{7}\ \mathrm{kJ/g}
\]
**b)** Con los ΔH de combustión del ejercicio 6:
\[
|\Delta H_{\mathrm{mezcla}}|=0{,}740(890)+0{,}162(2219)+0{,}098(2877)\approx1300\ \mathrm{kJ/mol}
\]
\[
n=\frac{8{,}20\times10^{7}}{1300}=6{,}31\times10^{4}\ \mathrm{mol}
\]
\[
V=\frac{nRT}{p}=\frac{(6{,}31\times10^{4})(0{,}08206)(298{,}15)}{40{,}0}\approx3{,}86\times10^{4}\ \mathrm{L}\approx38{,}6\ \mathrm{m^3}
\]
Un gramo de U-235 equivale a casi 39 m³ de gas natural comprimido a 40 atm: esa es la diferencia de escala entre energía nuclear y energía química.

### Ejercicio 9 — Respiración celular
> 9) La reacción global del proceso respiratorio puede ser simplificada mediante: C₆H₁₂O₆ (s) + 6 O₂ (g) → 6 H₂O (l) + 6 CO₂ (g)
> a. Calcular la variación de entalpía del proceso respiratorio a partir de las entalpías de formación. (Resolver mediante Ley de Hess). DATO: ΔH°f C₆H₁₂O₆ (s) = −74,8 kJ/mol
> b. ¿Cuánta energía se obtiene a partir de 10 g de glucosa?
> c. Sabiendo que la entalpía de combustión de la sacarosa (C₁₂H₂₂O₁₁) es de −5643 kJ/mol, ¿se obtiene más energía al metabolizar 1 g de glucosa o 1 g de sacarosa?

**Dato a revisar:** −74,8 kJ/mol es el ΔH°f del **metano** (aparece igual en el ejercicio 2c); parece copiado por error. El valor de la glucosa es aproximadamente **−1273,3 kJ/mol**. Con −74,8 se obtendría −4001 kJ/mol (22,2 kJ/g), mucho más por gramo que la sacarosa del inciso c: un resultado sin sentido químico. Se resuelve con el valor correcto; conviene consultarlo con la profesora.

**a)**
\[
\Delta H^\circ=[6(-285{,}8)+6(-393{,}5)]-[(-1273{,}3)+6(0)]=-4075{,}8+1273{,}3
\]
\[
\Delta H^\circ=-2802{,}5\ \mathrm{kJ/mol}
\]
**b)** M(glucosa) = 180,16 g/mol.
\[
n=\frac{10}{180{,}16}=0{,}0555\ \mathrm{mol}\qquad q=0{,}0555\times(-2802{,}5)\approx-155{,}6\ \mathrm{kJ}
\]
**c)** M(sacarosa) = 342,30 g/mol.
\[
\text{glucosa: }\frac{2802{,}5}{180{,}16}=15{,}6\ \mathrm{kJ/g}\qquad \text{sacarosa: }\frac{5643}{342{,}30}=16{,}5\ \mathrm{kJ/g}
\]
**La sacarosa da un poco más de energía por gramo** (≈ 6 % más): al formarse a partir de dos monosacáridos pierde una molécula de agua, que no aporta energía.

### Ejercicio 10 — Fermentación
> 10) La reacción global del proceso de fermentación es: C₆H₁₂O₆ (s) → C₂H₅OH (l) + CO₂ (g)
> a. Balancear la ecuación que representa la reacción de fermentación de la glucosa.
> b. Calcular la cantidad de etanol que se generará a partir de 1 kg de glucosa.
> c. Calcular cuánta energía se obtiene por fermentación de 1 kg de glucosa, sabiendo que la entalpía de combustión del etanol (C₂H₅OH (l)) es −1367 kJ/mol.
> d. A partir de lo calculado en el ejercicio anterior y en este, ¿cuál de los dos procesos, respiración o fermentación, es más eficiente?

**a)**
\[
\mathrm{C_6H_{12}O_6(s)\rightarrow2C_2H_5OH(l)+2CO_2(g)}
\]
**b)**
\[
n_{\mathrm{glucosa}}=\frac{1000}{180{,}16}=5{,}551\ \mathrm{mol}\qquad n_{\mathrm{etanol}}=2(5{,}551)=11{,}10\ \mathrm{mol}
\]
\[
m_{\mathrm{etanol}}=11{,}10\times46{,}07\approx511\ \mathrm{g}
\]
**c) Hess con combustiones:** quemar la glucosa entera y «des-quemar» los dos etanoles (invertir su combustión).
\[
\mathrm{C_6H_{12}O_6+6O_2\rightarrow6CO_2+6H_2O}\qquad -2802{,}5\ \mathrm{kJ}
\]
\[
\mathrm{4CO_2+6H_2O\rightarrow2C_2H_5OH+6O_2}\qquad -2(-1367)=+2734\ \mathrm{kJ}
\]
\[
\Delta H_{\mathrm{ferm}}=-2802{,}5+2734=-68{,}5\ \mathrm{kJ/mol}
\]
\[
q_{1\,\mathrm{kg}}=5{,}551\times(-68{,}5)\approx-380\ \mathrm{kJ}
\]
Comprobación con la tabla: 2(−277,7) + 2(−393,5) − (−1273,3) = −69,1 kJ/mol ✔.

**d)**
\[
\text{respiracion: }5{,}551\times2802{,}5\approx15\,560\ \mathrm{kJ/kg}\qquad \text{fermentacion: }\approx380\ \mathrm{kJ/kg}
\]
**La respiración libera unas 41 veces más energía.** La fermentación deja casi toda la energía guardada en el etanol (≈ 97,5 %), que todavía se puede quemar.

## Antes de entregar
- Escribir siempre los **estados** (s, l, g): el agua líquida y el vapor tienen ΔH°f distintos.
- Elementos en su estado estándar: ΔH°f = 0. Formas no estables (diamante, O₃, K líquido a 25 °C) no son cero.
- Invertir una reacción cambia el signo de ΔH; multiplicarla multiplica ΔH.
- Con formaciones: **productos − reactivos**. Con combustiones: **reactivos − productos**.
- ΔH en kJ/mol es por mol de reacción tal como está escrita; para una cantidad concreta, multiplicar por los moles.
- Mezclas de gases: promediar ΔH con **fracciones molares**.
- Revisar los datos dudosos de la guía: tabla de la hoja final no cargada, «+» faltante en 2b, ΔH de i y ii en 3a que salen de la tabla, y el ΔH°f de la glucosa en 9a (−74,8 es el del metano).
