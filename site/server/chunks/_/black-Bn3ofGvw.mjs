import { ho as useLanguage, hn as useI18n, eS as createMemo, eV as createSignal, gR as ssr, fg as escape, eO as createComponent, gS as ssrAttribute, gW as ssrStyleProperty, gV as ssrStyle, gU as ssrHydrationKey, b6 as Meta, bh as Title } from "./entry-server.mjs";
import { g as github } from "./github-B48ttmlL.mjs";
import { c as config } from "./config-CLn4Lrfx.mjs";
import { L as LanguagePicker } from "./language-picker-D2B92qTO.mjs";
import { L as LocaleLinks } from "./locale-links-CIDaVXV9.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./dropdown-siW1he_u.mjs";
import "./icon-jPXYW3P4.mjs";
var _tmpl$$1 = ["<div", ' style="', '"></div>'];
const defaultConfig = {
  placement: [0.5, -0.15],
  color: "#ffffff",
  speed: 0.8,
  spread: 0.5,
  length: 4,
  width: 0.15,
  pulsating: [0.95, 1.1],
  distance: 3.5,
  saturation: 0.35,
  noiseAmount: 0.15,
  distortion: 0.05,
  opacity: 0.325,
  particles: {
    enabled: true,
    amount: 70,
    size: [1.25, 1.5],
    speed: 0.75,
    opacity: 0.9,
    drift: 1.5
  }
};
function Spotlight(props) {
  props.config();
  const [isVisible, setIsVisible] = createSignal(false);
  return ssr(_tmpl$$1, ssrHydrationKey() + ssrAttribute("class", escape(`spotlight-container ${props.class ?? ""}`.trim(), true), false), ssrStyleProperty("opacity:", escape(props.config().opacity, true)));
}
var _tmpl$ = ["<svg", ' xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" fill="none"><title>OpenWriter</title><g transform="scale(0.7619)"><rect x="6.30" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20" fill="#4B4646"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80" fill="#4B4646"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect></g></svg>'], _tmpl$2 = ["<div", ' data-page="black"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><header data-component="header">', '</header><main data-component="content"><div data-slot="hero"><h1>', "</h1><p>", '</p></div><div data-slot="hero-black" style="', '"><svg width="591" height="90" viewBox="0 0 591 90" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hero-black-fill-gradient" x1="290.82" y1="1.57422" x2="290.82" y2="87.0326" gradientUnits="userSpaceOnUse"><stop stop-color="white"></stop><stop offset="1" stop-color="white" stop-opacity="0"></stop></linearGradient><linearGradient id="hero-black-stroke-gradient" x1="290.82" y1="2.03255" x2="290.82" y2="87.0325" gradientUnits="userSpaceOnUse"><stop stop-color="', '"></stop><stop offset="1" stop-color="white" stop-opacity="0"></stop></linearGradient><linearGradient id="hero-black-shimmer-gradient" x1="0" y1="0" x2="591" y2="0" gradientUnits="userSpaceOnUse"><stop', ' stop-color="transparent"></stop><stop', ' stop-color="', '"></stop><stop', ' stop-color="transparent"></stop></linearGradient><linearGradient id="hero-black-top-glow" x1="290.82" y1="0" x2="290.82" y2="45" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="', '"></stop><stop offset="1" stop-color="transparent"></stop></linearGradient><linearGradient id="hero-black-shimmer-mask" x1="290.82" y1="0" x2="290.82" y2="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="white"></stop><stop offset="0.8" stop-color="white" stop-opacity="0.5"></stop><stop offset="1" stop-color="white" stop-opacity="0"></stop></linearGradient><mask id="shimmer-top-mask"><rect x="0" y="0" width="591" height="90" fill="url(#hero-black-shimmer-mask)"></rect></mask></defs><g transform="translate(44.8 0) scale(2.142857)" data-slot="black-base" fill="url(#hero-black-fill-gradient)"', ' stroke="url(#hero-black-stroke-gradient)" stroke-width="0.7"><rect x="6.30" y="7.50" width="10.80" height="5.40"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40"></rect></g><g transform="translate(44.8 0) scale(2.142857)" data-slot="black-glow" fill="url(#hero-black-top-glow)" stroke="none"><rect x="6.30" y="7.50" width="10.80" height="5.40"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40"></rect></g><g transform="translate(44.8 0) scale(2.142857)" data-slot="black-shimmer" fill="url(#hero-black-shimmer-gradient)" stroke="none" mask="url(#shimmer-top-mask)" style="', '"><rect x="6.30" y="7.50" width="10.80" height="5.40"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40"></rect></g></svg></div><!--$-->', '<!--/--></main><footer data-component="footer"><div data-slot="footer-content"><span data-slot="anomaly">©<!--$-->', '<!--/--> <a href="https://anoma.ly">Anomaly</a></span><a', ' target="_blank"><!--$-->', '<!--/--> <span data-slot="github-stars">[<!--$-->', "<!--/-->]</span></a><a", ">", "</a><!--$-->", "<!--/--><span>", "</span><span>", '</span></div><span data-slot="anomaly-alt">©<!--$-->', '<!--/--> <a href="https://anoma.ly">Anomaly</a></span></footer></div>'];
const id$$ = "src/routes/black.tsx?pick=default&pick=$css";
function BlackLayout(props) {
  const language = useLanguage();
  const i18n = useI18n();
  const githubData = createAsync(() => github());
  const starCount = createMemo(() => githubData()?.stars ? new Intl.NumberFormat(language.tag(language.locale()), {
    notation: "compact",
    compactDisplay: "short"
  }).format(githubData().stars) : config.github.starsFormatted.compact);
  const [spotlightAnimationState, setSpotlightAnimationState] = createSignal({
    time: 0,
    intensity: 0.5,
    pulseValue: 1
  });
  const svgLightingValues = createMemo(() => {
    const state = spotlightAnimationState();
    const t = state.time;
    const wave1 = Math.sin(t * 1.5) * 0.5 + 0.5;
    const wave2 = Math.sin(t * 2.3 + 1.2) * 0.5 + 0.5;
    const wave3 = Math.sin(t * 0.8 + 2.5) * 0.5 + 0.5;
    const shimmerPos = Math.sin(t * 0.7) * 0.5 + 0.5;
    const glowIntensity = Math.max(state.intensity * state.pulseValue * 0.35, 0.15);
    const fillOpacity = Math.max(0.1 + wave1 * 0.08 * state.pulseValue, 0.12);
    const strokeBrightness = Math.max(55 + wave2 * 25 * state.pulseValue, 60);
    const shimmerIntensity = Math.max(wave3 * 0.15 * state.pulseValue, 0.08);
    return {
      glowIntensity,
      fillOpacity,
      strokeBrightness,
      shimmerPos,
      shimmerIntensity
    };
  });
  const svgLightingStyle = createMemo(() => {
    const values = svgLightingValues();
    return {
      "--hero-black-glow-intensity": values.glowIntensity.toFixed(3),
      "--hero-black-stroke-brightness": `${values.strokeBrightness.toFixed(0)}%`
    };
  });
  const handleAnimationFrame = (state) => {
    setSpotlightAnimationState(state);
  };
  const spotlightConfig = () => defaultConfig;
  return ssr(_tmpl$2, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("black.meta.title");
    }
  })), escape(createComponent(Meta, {
    name: "description",
    get content() {
      return i18n.t("black.meta.description");
    }
  })), escape(createComponent(LocaleLinks, {
    path: "/black"
  })), escape(createComponent(Meta, {
    property: "og:type",
    content: "website"
  })), escape(createComponent(Meta, {
    property: "og:url",
    get content() {
      return `${config.baseUrl}${language.route("/black")}`;
    }
  })), escape(createComponent(Meta, {
    property: "og:title",
    get content() {
      return i18n.t("black.meta.title");
    }
  })), escape(createComponent(Meta, {
    property: "og:description",
    get content() {
      return i18n.t("black.meta.description");
    }
  })), escape(createComponent(Meta, {
    property: "og:image",
    content: "/social-share-black.png"
  })), escape(createComponent(Meta, {
    name: "twitter:card",
    content: "summary_large_image"
  })), escape(createComponent(Meta, {
    name: "twitter:title",
    get content() {
      return i18n.t("black.meta.title");
    }
  })), escape(createComponent(Meta, {
    name: "twitter:description",
    get content() {
      return i18n.t("black.meta.description");
    }
  })), escape(createComponent(Meta, {
    name: "twitter:image",
    content: "/social-share-black.png"
  })), escape(createComponent(Spotlight, {
    config: spotlightConfig,
    "class": "header-spotlight",
    onAnimationFrame: handleAnimationFrame
  })), escape(createComponent(A, {
    get href() {
      return language.route("/");
    },
    "data-component": "header-logo",
    get children() {
      return ssr(_tmpl$, ssrHydrationKey());
    }
  })), escape(i18n.t("black.hero.title")), escape(i18n.t("black.hero.subtitle")), ssrStyle(svgLightingStyle()), `hsl(0 0% ${escape(svgLightingValues().strokeBrightness, true)}%)`, ssrAttribute("offset", escape(Math.max(0, svgLightingValues().shimmerPos - 0.12), true), false), ssrAttribute("offset", escape(svgLightingValues().shimmerPos, true), false), `rgba(255, 255, 255, ${escape(svgLightingValues().shimmerIntensity, true)})`, ssrAttribute("offset", escape(Math.min(1, svgLightingValues().shimmerPos + 0.12), true), false), `rgba(255, 255, 255, ${escape(svgLightingValues().glowIntensity, true)})`, ssrAttribute("fill-opacity", escape(svgLightingValues().fillOpacity, true), false), ssrStyleProperty("mix-blend-mode:", "overlay"), escape(props.children), escape((/* @__PURE__ */ new Date()).getFullYear()), ssrAttribute("href", escape(config.github.repoUrl, true), false), escape(i18n.t("nav.github")), escape(starCount()), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("nav.docs")), escape(createComponent(LanguagePicker, {
    align: "right"
  })), escape(createComponent(A, {
    get href() {
      return language.route("/legal/privacy-policy");
    },
    get children() {
      return i18n.t("legal.privacy");
    }
  })), escape(createComponent(A, {
    get href() {
      return language.route("/legal/terms-of-service");
    },
    get children() {
      return i18n.t("legal.terms");
    }
  })), escape((/* @__PURE__ */ new Date()).getFullYear()));
}
export {
  BlackLayout as default,
  id$$
};
