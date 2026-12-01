
import React, { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';

import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './Jornal.module.scss';
import useJornal from '../State/Hooks/useJornal';

const Jornal = () => {
  const { jornalId } = useParams<{ jornalId: string }>();
  const { jornalImagens } = useJornal();

  const images = jornalId ? jornalImagens[jornalId] || [] : [];

  const swiperRef = useRef<SwiperClass | null>(null);
  const [numeroPagina, setNumeroPagina] = useState('');
  const [erroPagina, setErroPagina] = useState('');

  const handleNumeroPagina = (valor: string) => {
    setNumeroPagina(valor);
    setErroPagina('');

    if (valor === '') {
      swiperRef.current?.slideTo(0);
      setErroPagina('');
      return;
    }

    const numero = Number(valor);

    if (!Number.isInteger(numero) || numero < 1 || numero > images.length) {
      setErroPagina(`Digite um número entre 1 e ${images.length}.`);
      return;
    }

    swiperRef.current?.slideTo(numero - 1);
  };

  return (
    <main className={styles.journalPage}>
      {images.length > 0 ? (
        <>
          <div className={styles.journalInfo}>
            <span>ARQUIVO HISTÓRICO • TROPA DO JUÍZO FINAL</span>
            <h2>Arquivo da edição</h2>
            <p>
              Explore as páginas e relembre os acontecimentos registrados.
            </p>

            <div className={styles.pageCounter}>
              <span>{images.length}</span> páginas disponíveis
            </div>

            <div className={styles.pageSearch}>
              <input
                type="number"
                min="1"
                max={images.length}
                placeholder="Digite o número da página"
                value={numeroPagina}
                onChange={(event) => handleNumeroPagina(event.target.value)}
              />
            </div>

            {erroPagina && (
              <p className={styles.pageError}>{erroPagina}</p>
            )}
          </div>

          <div className={styles.reader}>
            <Swiper
              modules={[Navigation, Pagination, Keyboard]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setNumeroPagina(String(swiper.activeIndex + 1));
                setErroPagina('');
              }}
              spaceBetween={20}
              slidesPerView={1}
              autoHeight={true}
              navigation
              keyboard={{ enabled: true }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              className={styles.journalSwiper}
            >
              {images.map((image: string, index: number) => (
                <SwiperSlide key={index}>
                  <img
                    src={image}
                    alt={`Página ${index + 1} do jornal`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className={styles.readerFooter}>
            <span>Use as setas para navegar entre as páginas</span>
            <span>Você está lendo uma edição do arquivo da tropa.</span>
          </div>
        </>
      ) : (
        <div className={styles.emptyState}>
          <span>📰</span>
          <h2>Jornal não encontrado</h2>
          <p>Não existem páginas disponíveis para esta edição.</p>
        </div>
      )}
    </main>
  );
};

export default Jornal;
