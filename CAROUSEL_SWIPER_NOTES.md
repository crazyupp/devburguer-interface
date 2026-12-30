# Carrossel de categorias com Swiper

## Comandos

Dentro da pasta do projeto:

```bash
yarn add swiper
yarn remove react-multi-carousel
yarn dev
```

O `swiper` é a biblioteca moderna usada para criar o carrossel.

O `react-multi-carousel` foi removido porque era antigo e estava causando incompatibilidade com o Vite moderno.

---

## Arquivo 1

```text
src/components/CategoryCarousel/index.jsx
```

```jsx
import { useEffect, useRef, useState } from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';

import { api } from '../../services/api';
import {
  CategoryImage,
  CategoryName,
  CategorySlide,
  Container,
  CarouselWrapper,
  NextButton,
  PreviousButton,
  Title,
} from './styles';

export function CategoriesCarousel() {
  const [categories, setCategories] = useState([]);
  const swiperRef = useRef(null);

  useEffect(() => {
    async function loadCategories() {
      const response = await api.get('/category');
      setCategories(response.data);
    }

    loadCategories();
  }, []);

  function previousSlide() {
    swiperRef.current?.slidePrev();
  }

  function nextSlide() {
    swiperRef.current?.slideNext();
  }

  return (
    <Container>
      <Title>Categories</Title>

      <CarouselWrapper>
        <PreviousButton
          type="button"
          onClick={previousSlide}
          aria-label="Categoria anterior"
        >
          ‹
        </PreviousButton>

        <Swiper
          modules={[Pagination, Autoplay]}
          loop={categories.length > 3}
          speed={600}
          spaceBetween={16}
          slidesPerView={1}
          pagination={{
            clickable: true,
          }}
          autoplay={
            categories.length > 3
              ? {
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 12,
            },
            690: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <CategorySlide>
                <CategoryImage
                  src={category.url}
                  alt={category.name}
                />

                <CategoryName>{category.name}</CategoryName>
              </CategorySlide>
            </SwiperSlide>
          ))}
        </Swiper>

        <NextButton
          type="button"
          onClick={nextSlide}
          aria-label="Próxima categoria"
        >
          ›
        </NextButton>
      </CarouselWrapper>
    </Container>
  );
}
```

---

## Arquivo 2

```text
src/components/CategoryCarousel/styles.js
```

```jsx
import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px;
`;

export const Title = styled.h2`
  margin-bottom: 20px;
`;

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const CategorySlide = styled.div`
  position: relative;
  overflow: hidden;
  min-height: 220px;
  border-radius: 8px;
  background: #dddddd;
`;

export const CategoryImage = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
`;

export const CategoryName = styled.span`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 16px;
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
`;

export const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  z-index: 10;
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 50%;
  background: #000000;
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  transform: translateY(-50%);
`;

export const PreviousButton = styled(NavigationButton)`
  left: -18px;
`;

export const NextButton = styled(NavigationButton)`
  right: -18px;
`;
```

---

## Arquivo 3

```text
src/styles/globalStyles.js
```

```jsx
import { createGlobalStyle } from 'styled-components';

const globaStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    outline: none;
    font-family: "Poppins", sans-serif;
    font-weight: 400;
    font-style: normal;
  }

  button,
  a {
    cursor: pointer;
  }
`;

export default globaStyles;
```

O CSS antigo do carrossel manual foi removido:

```css
.carousel
.carousel-item
overflow-x
scroll-snap-type
```

O Swiper controla a rolagem agora.

---

# Explicação

## Dependências

```bash
yarn add swiper
```

Instala o Swiper.

```bash
yarn remove react-multi-carousel
```

Remove o carrossel antigo.

---

## useState

```jsx
const [categories, setCategories] = useState([]);
```

`categories` começa como array vazio.

`setCategories` altera o array.

---

## useEffect

```jsx
useEffect(() => {
  async function loadCategories() {
    const response = await api.get('/category');
    setCategories(response.data);
  }

  loadCategories();
}, []);
```

Executa a busca quando o componente abre.

```jsx
api.get('/category')
```

faz uma requisição GET.

```jsx
response.data
```

é o array recebido pela API.

```jsx
setCategories(response.data)
```

salva o array no estado.

---

## useRef

```jsx
const swiperRef = useRef(null);
```

Guarda o objeto do Swiper.

```jsx
onSwiper={(swiper) => {
  swiperRef.current = swiper;
}}
```

Quando o Swiper é criado, o objeto é salvo.

---

## Botões

```jsx
function previousSlide() {
  swiperRef.current?.slidePrev();
}

function nextSlide() {
  swiperRef.current?.slideNext();
}
```

`slidePrev()` move para anterior.

`slideNext()` move para próximo.

`?.` evita erro quando o Swiper ainda não existe.

---

## Swiper

```jsx
<Swiper
  modules={[Pagination, Autoplay]}
  loop={categories.length > 3}
  speed={600}
  spaceBetween={16}
  slidesPerView={1}
  pagination={{ clickable: true }}
  autoplay={...}
  breakpoints={{ ... }}
  onSwiper={...}
>
```

### modules

```jsx
modules={[Pagination, Autoplay]}
```

Ativa:

- Paginação.
- Autoplay.

### loop

```jsx
loop={categories.length > 3}
```

Loop ativo somente com mais de 3 categorias.

### speed

```jsx
speed={600}
```

Animação de 600ms.

### spaceBetween

```jsx
spaceBetween={16}
```

Espaço de 16px entre slides.

### slidesPerView

```jsx
slidesPerView={1}
```

Valor inicial: 1 slide por vez.

### pagination

```jsx
pagination={{
  clickable: true,
}}
```

Mostra indicadores clicáveis.

### autoplay

```jsx
delay: 3000
```

Troca a cada 3 segundos.

```jsx
disableOnInteraction: false
```

Continua após interação.

```jsx
pauseOnMouseEnter: true
```

Pausa enquanto o mouse está sobre o carrossel.

---

## Breakpoints

```jsx
breakpoints={{
  0: {
    slidesPerView: 1,
    spaceBetween: 12,
  },
  690: {
    slidesPerView: 2,
    spaceBetween: 16,
  },
  1280: {
    slidesPerView: 3,
    spaceBetween: 16,
  },
}}
```

- Até 689px: 1 slide.
- A partir de 690px: 2 slides.
- A partir de 1280px: 3 slides.

---

## map

```jsx
{categories.map((category) => (
  <SwiperSlide key={category.id}>
```

Percorre o array.

Cada categoria vira um `SwiperSlide`.

`key` identifica cada slide.

---

## Imagem

```jsx
<CategoryImage
  src={category.url}
  alt={category.name}
/>
```

O backend retorna:

```json
{
  "id": 1,
  "name": "Entradas",
  "path": "arquivo.png",
  "url": "http://localhost:3001/category-file/arquivo.png"
}
```

O campo correto da imagem é:

```jsx
category.url
```

Não é:

```jsx
category.url_image
```

---

## Nome

```jsx
<CategoryName>{category.name}</CategoryName>
```

Mostra o nome da categoria.

---

## CategorySlide

```jsx
position: relative;
overflow: hidden;
min-height: 220px;
border-radius: 8px;
background: #dddddd;
```

Define o espaço do slide.

---

## CategoryImage

```jsx
width: 100%;
height: 220px;
object-fit: cover;
```

- Ocupa toda a largura.
- Altura fixa de 220px.
- `object-fit: cover` preenche sem deformar.

---

## CategoryName

```jsx
position: absolute;
right: 0;
bottom: 0;
left: 0;
padding: 16px;
background: rgba(0, 0, 0, 0.65);
color: #ffffff;
```

Posiciona o nome sobre a parte inferior da imagem.

---

## Botões

```jsx
<PreviousButton
  type="button"
  onClick={previousSlide}
>
  ‹
</PreviousButton>
```

O clique executa `previousSlide()`.

```jsx
<NextButton
  type="button"
  onClick={nextSlide}
>
  ›
</NextButton>
```

O clique executa `nextSlide()`.

---

# Fluxo completo

```text
API /category
→ response.data
→ setCategories
→ categories recebe array
→ map percorre categorias
→ cada categoria vira SwiperSlide
→ slide contém imagem + nome
→ Swiper controla movimento
→ breakpoints alteram quantidade por tela
→ autoplay move automaticamente
→ botões usam slidePrev/slideNext
→ pagination mostra indicadores
→ loop volta ao início
```

---

# Rodar

```bash
yarn dev
```

Abrir:

```text
http://localhost:5173
```

O backend também precisa estar rodando na porta:

```text
http://localhost:3001
```
