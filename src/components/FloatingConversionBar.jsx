import React from 'react';
import './FloatingConversionBar.css';
import { MdChatBubbleOutline, MdPhone } from 'react-icons/md';

const FloatingConversionBar = () => {
  return (
    <div className="floating-bar">
      <button className="float-btn chat-btn">
        <MdChatBubbleOutline className="float-icon" />
        <span>在线客服</span>
      </button>
      <button className="float-btn phone-btn">
        <MdPhone className="float-icon" />
        <span>电话咨询</span>
      </button>
    </div>
  );
};

export default FloatingConversionBar;
