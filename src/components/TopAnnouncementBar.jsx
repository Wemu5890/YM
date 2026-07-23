import React from 'react';
import './TopAnnouncementBar.css';
import { MdLanguage, MdAccessTime } from 'react-icons/md';

const TopAnnouncementBar = () => {
  return (
    <div className="top-announcement-bar">
      <div className="container announcement-content">
        <div className="announcement-left">
          <span className="emergency-notice">【紧急通知】节假日营业时间调整，点击查看详情</span>
        </div>
        <div className="announcement-right">
          <div className="working-hours">
            <MdAccessTime className="icon" /> 营业时间: 09:00 - 20:00
          </div>
          <div className="language-selector">
            <MdLanguage className="icon" />
            <select>
              <option value="zh">中文</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopAnnouncementBar;
