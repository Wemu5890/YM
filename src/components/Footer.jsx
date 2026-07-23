import React from 'react';
import './Footer.css';
import { MdLocationOn, MdPhone, MdEmail } from 'react-icons/md';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>VICTORIA</h2>
            <span>MEDICAL AESTHETICS</span>
            <p>亚洲高定医美引领者，致力于为您提供安全、专业、奢华的医美服务体验。</p>
          </div>
          
          <div className="footer-links">
            <h4>快速导航</h4>
            <ul>
              <li><a href="#home">关于我们</a></li>
              <li><a href="#services">核心项目</a></li>
              <li><a href="#doctors">专家团队</a></li>
              <li><a href="#cases">真实案例</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>联系我们</h4>
            <ul>
              <li><MdLocationOn className="f-icon" /> 北京市朝阳区建国路88号</li>
              <li><MdPhone className="f-icon" /> 400-888-9999</li>
              <li><MdEmail className="f-icon" /> contact@victoria-medical.com</li>
              <li>营业时间: 周一至周日 09:00 - 20:00</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} Victoria Medical Cosmetics. All Rights Reserved.
          </div>
          <div className="footer-legal">
            <span>医疗机构执业许可证：1234567890</span>
            <a href="#">隐私政策</a>
            <a href="#">免责声明</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
