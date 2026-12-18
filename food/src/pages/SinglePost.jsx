import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SinglePostBody from '../components/SinglePostBody';

const SinglePost = () => {
  return (
    <div className="single-post-page">
      <Header />
      <main>
        <SinglePostBody />
      </main>
      <Footer />
    </div>
  );
};

export default SinglePost;