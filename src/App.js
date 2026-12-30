import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";
import Home from "./components/Home";
import ArticlesGrid from "./components/ArticlesGrid";
import Fintech from "./components/Fintech";
import Musings from "./components/Musings";
import Music from "./components/Music";
import Reads from "./components/Reads";


import { FaithChanges, DX, OF, SamburuGirls, There, Firsts, IteratingDX, Who, Prayed, Homegoing, Julie, WhatDoesFeelingAliveMean, ThingsFallApart, EveryDayIsForTheThief, GodKnowsWhatHeIsDoingLikeMad, TheGirlWithTheLoudingVoice, Maame, FrontierMadness } from "./components/BlogPosts";

const { PageHead } = require("./PageHead");

function RouteHead() {
  const { pathname } = useLocation();
  return <PageHead pathname={pathname} />;
}

function App() {
  return (
    <Router>
      <RouteHead />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ArticlesGrid" element={<ArticlesGrid />} />
        <Route path="/fintech" element={<Fintech />} />
        <Route path="/Musings" element={<Musings />} />
        <Route path="/Music" element={<Music />} />
        <Route path="/Reads" element={<Reads />} />
        <Route path="/blog/faith-changes" element={<FaithChanges />} />
        <Route path="/blog/DX" element={<DX />} />
        <Route path="/blog/OF" element={<OF />} />
        <Route path="/blog/IteratingDX" element={<IteratingDX />} />
        <Route path="/blog/faith-changes" element={<FaithChanges />} />
<Route path="/blog/what-is-the-cost-of-education-for-a-samburu-girl" element={<SamburuGirls />} />
<Route path="/blog/SamburuGirls" element={<Navigate to="/blog/what-is-the-cost-of-education-for-a-samburu-girl" replace />} />
<Route path="/blog/im-there-the-story-behind-the-song" element={<There />} />
<Route path="/blog/firsts-a-2024-recap" element={<Firsts />} />
<Route path="/blog/who-decides-what-gets-funded-in-africa" element={<Who />} />
<Route path="/blog/to-those-who-pray-for-us" element={<Prayed />} />  {/* ← new slug route */}
<Route path="/blog/Prayed" element={<Navigate to="/blog/to-those-who-pray-for-us" replace />} />  {/* ← old redirect */}
<Route path="/blog/my-learnings-and-strategies-in-building-better-developer-experience" element={<DX />} />
<Route path="/blog/empowering-financial-communities-through-open-source-readiness" element={<OF />} />
<Route path="/blog/iterating-on-developer-experience" element={<IteratingDX />} />
<Route path="/blog/julie-julia-and-me" element={<Julie />} />
<Route path="/blog/what-does-feeling-alive-mean" element={<WhatDoesFeelingAliveMean />} />
<Route path="/blog/God-knows-what-He-is-doing-like-mad" element={<GodKnowsWhatHeIsDoingLikeMad />} />

<Route path="/reads/homegoing" element={<Homegoing />} />
<Route path="/reads/things-fall-apart" element={<ThingsFallApart />} />
<Route path="/reads/every-day-is-for-the-thief" element={<EveryDayIsForTheThief />} />
<Route path="/reads/frontier-madness" element={<FrontierMadness />} />
<Route path="/reads/the-girl-with-the-louding-voice" element={<TheGirlWithTheLoudingVoice />} />
<Route path="/reads/maame" element={<Maame />} />


      </Routes>
    </Router>
  );
}

export default App;
