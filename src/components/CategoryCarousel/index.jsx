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
                <CategoryImage src={category.url} alt={category.name} />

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
