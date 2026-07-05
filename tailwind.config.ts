import type { Config } from "tailwindcss";
const config: Config = {
  content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
  theme:{extend:{
    colors:{bg:"#0a0f1c",panel:"#101728",line:"#1f293f",muted:"#96a2b7",accent:"#7dd3fc",accent2:"#a78bfa"}
  }},
  plugins:[]
};
export default config;