"use client";

import { useCallback, useState } from "react";
import { externalLinks, footerExplore, site } from "@/lib/data";
import Modal from "./Modal";
import Socials from "./Socials";
import { PrivacyContent, TermsContent } from "./LegalContent";

type ModalId = "privacy-modal" | "terms-modal" | null;

export default function Footer() {
  const [openModal, setOpenModal] = useState<ModalId>(null);
  const close = useCallback(() => setOpenModal(null), []);
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <a href="#home" className="brand">
              <span className="brand__mark">AP</span>
              <span className="brand__text">
                <span className="brand__name">{site.name}</span>
                <span className="brand__role">Portugal</span>
              </span>
            </a>
            <p>
              Software Engineer, entrepreneur, digital marketing enthusiast and passionate
              traveller. Founder &amp; Director of Digital Boosting Nepal.
            </p>
            <Socials className="footer__socials" />
          </div>

          <div>
            <h5>Explore</h5>
            <div className="footer__list">
              {footerExplore.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5>Legal &amp; Links</h5>
            <div className="footer__list">
              <button type="button" onClick={() => setOpenModal("privacy-modal")}>
                Privacy Policy
              </button>
              <button type="button" onClick={() => setOpenModal("terms-modal")}>
                Terms &amp; Conditions
              </button>
              <a href={externalLinks.smait.href} target="_blank" rel="noopener noreferrer">
                {externalLinks.smait.label}
              </a>
              <a href={externalLinks.santosh.href} target="_blank" rel="noopener noreferrer">
                {externalLinks.santosh.label}
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span suppressHydrationWarning>
            &copy; {year} {site.name}. All rights reserved.
          </span>
          <span className="credit">
            Website designed &amp; developed by
            <a href={externalLinks.santosh.href} target="_blank" rel="noopener noreferrer">
              {externalLinks.santosh.label}
            </a>
            <span className="dot-sep">•</span>
            A product of
            <a href={externalLinks.smait.href} target="_blank" rel="noopener noreferrer">
              {externalLinks.smait.label}
            </a>
          </span>
        </div>
      </footer>

      <Modal id="privacy-modal" title="Privacy Policy" open={openModal === "privacy-modal"} onClose={close}>
        <PrivacyContent />
      </Modal>
      <Modal id="terms-modal" title="Terms & Conditions" open={openModal === "terms-modal"} onClose={close}>
        <TermsContent />
      </Modal>
    </>
  );
}
