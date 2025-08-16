import {
  Footer,
  FooterCopyright,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import React from "react";

function MyFooter() {
  return (
    <Footer container className="text-white bg-gradient-to-r from-blue-800 to-teal-700">
      <div className="grid w-full max-w-screen-xl grid-cols-1 gap-8 px-4 py-10 mx-auto md:grid-cols-4">
        {/* About Section */}
        <div>
          <FooterTitle title="About" />
          <FooterLinkGroup col>
            <FooterLink href="#">Our Story</FooterLink>
            <FooterLink href="#">Team</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
          </FooterLinkGroup>
        </div>

        {/* Support Section */}
        <div>
          <FooterTitle title="Support" />
          <FooterLinkGroup col>
            <FooterLink href="#">Help Center</FooterLink>
            <FooterLink href="#">FAQs</FooterLink>
            <FooterLink href="#">Live Chat</FooterLink>
          </FooterLinkGroup>
        </div>

        {/* Legal Section */}
        <div>
          <FooterTitle title="Legal" />
          <FooterLinkGroup col>
            <FooterLink href="#">Terms & Conditions</FooterLink>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Cookie Policy</FooterLink>
          </FooterLinkGroup>
        </div>

        {/* Contact Info Section */}
        <div>
          <FooterTitle title="Contact Us" />
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:support@bookz.com" className="hover:underline">support@bookz.com</a></li>
            <li>Phone: <a href="tel:+1234567890" className="hover:underline">+1 (234) 567-890</a></li>
            <li>Address: <p className="not-italic">123 Bookz St, Knowledge City, 56789</p></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="flex flex-col items-center justify-between w-full px-4 py-5 border-t border-teal-400 sm:flex-row">
        <FooterCopyright href="#" by="Bookz™" year={2025} />
        <div className="flex mt-4 space-x-5 sm:mt-0">
          <FooterIcon href="#" icon={BsFacebook} />
          <FooterIcon href="https://www.instagram.com/aashrayaashru/" icon={BsInstagram} />
          <FooterIcon href="#" icon={BsTwitter} />
          <FooterIcon href="#" icon={BsGithub} />
        </div>
      </div>
    </Footer>
  );
}

export default MyFooter;
