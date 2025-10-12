'use client';

import { getTruckById } from '@/lib/api/clientApi';
import { Camper } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import css from './TruckClient.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Category from '@/components/Category/Category';

const TruckClient = () => {
  const params = useParams<{ id: string }>();
  const id = String(params?.id);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    comment: '',
  });
  const [activeTab, setActiveTab] = useState<'features' | 'reviews'>(
    'features'
  );

  const {
    data: truck,
    isSuccess,
    isError,
    isPending,
  } = useQuery<Camper>({
    queryKey: ['camper', id],
    queryFn: () => getTruckById(id),
    enabled: !!id,
    refetchOnMount: false,
  });

  const handleSubmit = () => {};
  const handleChange = () => {};

  return (
    <section className={css.details}>
      {isPending && <p>Loading camper...</p>}
      {isError && (
        <p className={css.errorText}>
          Something went wrong. Please try again later.
        </p>
      )}
      {isSuccess && (
        <>
          <div className={css.head}>
            <h2 className={css.title}>{truck?.name}</h2>
            <p className={css.reviews}>
              ⭐{truck?.rating}
              <Link
                href={`/catalog/${truck?.id}`}
                className={css.reviewLink}
              >{`(${truck?.reviews?.length} Reviews)`}</Link>
            </p>
            <p className={css.location}>
              <svg width={16} height={16}>
                <use href={'/images/sprite.svg#icon-location'} />
              </svg>
              {truck?.location}
            </p>
          </div>
          <p className={css.price}>€{truck.price}</p>
          <ul className={css.galleryList}>
            {truck.gallery?.map(img => (
              <li key={img.original}>
                <Image
                  src={img.original}
                  width={292}
                  height={312}
                  alt="Camper Logo"
                ></Image>
              </li>
            ))}
          </ul>
          <p>{truck.description}</p>

          <div className={css.tabs}>
            <div className={css.tabHeader}>
              <button
                onClick={() => setActiveTab('features')}
                className={`${css.tabButton} ${activeTab === 'features' ? css.active : ''}`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`${css.tabButton} ${activeTab === 'reviews' ? css.active : ''}`}
              >
                Reviews
              </button>
            </div>
          </div>

          <div className={css.detailsRender}>
            {activeTab === 'features' && (
              <div className={css.onRender}>
                <Category camper={truck} variant="card" />
                <h2 className={css.vehicle}>Vehicle details</h2>
                <ul className={css.vehicleList}>
                  <li key={truck.form} className={css.vehicleItem}>
                    <span>Form</span>
                    <span>{truck.form}</span>
                  </li>
                  <li key={truck.length} className={css.vehicleItem}>
                    <span>length</span>
                    <span>{truck.length}</span>
                  </li>
                  <li key={truck.width} className={css.vehicleItem}>
                    <span>width</span>
                    <span>{truck.width}</span>
                  </li>
                  <li key={truck.height} className={css.vehicleItem}>
                    <span>height</span>
                    <span> {truck.height}</span>
                  </li>
                  <li key={truck.tank} className={css.vehicleItem}>
                    <span>tank</span>
                    <span>{truck.tank}</span>
                  </li>
                  <li key={truck.consumption} className={css.vehicleItem}>
                    <span>consumption</span>
                    <span>{truck.consumption}</span>
                  </li>
                </ul>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className={css.reviews}>
                <ul className={css.commentList}>
                  {truck.reviews?.map(rev => (
                    <li key={rev.reviewer_name}>
                      <h2>{rev.reviewer_name}</h2>
                      <p>⭐{rev.reviewer_rating}</p>
                      <p>{rev.comment}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className={css.formBox}>
              <form className={css.form} onSubmit={handleSubmit}>
                <h2 className={css.titleForm}>Book your campervan now</h2>
                <p className={css.subtitle}>
                  Stay connected! We are always ready to help you.
                </p>

                <label className={css.label}>
                  Name*
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={css.input}
                  />
                </label>

                <label className={css.label}>
                  Email*
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={css.input}
                  />
                </label>

                <label className={css.label}>
                  Booking date*
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className={css.input}
                  />
                </label>

                <label className={css.label}>
                  Comment
                  <textarea
                    name="comment"
                    value={formData.comment}
                    onChange={handleChange}
                    rows={4}
                    className={`${css.input} ${css.textarea}`}
                  />
                </label>

                <button type="submit" className={css.button}>
                  Send
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default TruckClient;
