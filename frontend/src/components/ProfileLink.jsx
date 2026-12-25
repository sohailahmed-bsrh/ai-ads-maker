import React from 'react';
import './ProfileLink.css';

const PROFILE_URL = 'https://github.com/sohailahmed-bsrh';
const AVATAR_URL = 'https://avatars.githubusercontent.com/u/359389843?v=4';

export default function ProfileLink() {
  return (
    <a
      className="profile-link"
      href={PROFILE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Visit Sohail Ahmed's GitHub profile"
      title="Visit Sohail Ahmed on GitHub"
    >
      <img className="profile-link__avatar" src={AVATAR_URL} alt="" width="34" height="34" />
      <span className="profile-link__copy">
        <strong>Sohail Ahmed</strong>
        <small>AI Engineer · Data Scientist</small>
      </span>
      <svg className="profile-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4.5 11.5 11.5 4.5M5 4.5h6.5V11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
