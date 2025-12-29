import {use, useContext, useState } from 'react';

const colorPalette = [
  // Reds / Pinks
  "#FF6B6B", "#FF8C94", "#F67280", "#E84A5F",
  "#FF5C8A", "#FF7A85", "#FF9AA2", "#F28482",

  // Greens
  "#6BCB77", "#A8E6CF", "#81C784", "#00C9A7",
  "#55EFC4", "#2ECC71", "#9AEBA3", "#52B788",

  // Blues
  "#4D96FF", "#74B9FF", "#81ECEC", "#00B4D8",
  "#48CAE4", "#5DADE2", "#A3CEF1", "#3A86FF",

  // Yellows / Oranges
  "#FFD93D", "#FFB703", "#FF9F1C", "#FF9671",
  "#F4A261", "#E9C46A", "#FFC75F", "#FFB4A2",

  // Purples / Violets
  "#845EC2", "#B39DDB", "#C77DFF", "#9B5DE5",
  "#7B2CBF", "#A663CC", "#B5179E", "#7209B7",

  // Teals / Cyans
  "#834bebff", "#2EC4B6", "#5BC0BE", "#4DB6AC",
  "#90DBF4", "#48BFE3", "#64DFDF", "#80FFDB",

  // // Neutrals / Soft tones
  // "#F1FAEE", "#E0E0E0", "#DAD7CD", "#F8F9FA",
  // "#FAF3DD", "#ECE4DB", "#EDEDE9", "#FFF1E6"
];


const getcolor = ()=>{
    const usedColors = new Set();
    const randomIndex = Math.floor(Math.random() * colorPalette.length);
    if(usedColors.has(colorPalette[randomIndex])){
        return getcolor();
    }
    usedColors.add(colorPalette[randomIndex]);
    return colorPalette[randomIndex];
}


export default getcolor;