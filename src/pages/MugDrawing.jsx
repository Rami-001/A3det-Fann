import { sitePath } from '../sitePath';
import React, { useEffect, useRef, useState } from 'react';
import { Title } from '../components/Layout';
import { Art, Piece } from '../components/Art';
import Ticket from '../components/Ticket';
import StepCards from '../components/StepCards';
import { notify } from '../components/notify';
import '../styles/components.css';
import '../styles/mug-drawing.css';

const img = name => sitePath('/images/mug-drawing/' + name + '.webp');
const tools = ['Brush', 'Pencil', 'Eraser', 'Fill', 'Stickers'];
const colors = ['#792f43', '#ffb3c9', '#106c6c', '#f0e6ae', '#f08bb1'];
const mugs = ['Classic', 'Bow Handle', 'Round'];
const stickers = ['♥', '✿', '★', '☺'];
const PAD = '#ddefe6';
const W = 760;
const H = 420;

/** Paint pad: brush, pencil, eraser, fill, stickers, undo and clear. Works with mouse, pen and touch. */
function DrawingPad({ tool, color, padRef, onDraw }) {
  const canvas = useRef(null);
  const history = useRef([]);
  const drawing = useRef(false);

  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    ctx.fillStyle = PAD;
    ctx.fillRect(0, 0, W, H);
    padRef.current = {
      undo() {
        const last = history.current.pop();
        if (last) canvas.current.getContext('2d').putImageData(last, 0, 0);
      },
      clear() {
        save();
        const c = canvas.current.getContext('2d');
        c.fillStyle = PAD;
        c.fillRect(0, 0, W, H);
      },
      image: () => canvas.current.toDataURL('image/png'),
    };
  }, [padRef]);

  // The pad is drawn at 760 x 420 and scaled to fit the screen, so map the pointer back
  function point(event) {
    const box = canvas.current.getBoundingClientRect();
    return [((event.clientX - box.left) / box.width) * W, ((event.clientY - box.top) / box.height) * H];
  }
  function save() {
    history.current.push(canvas.current.getContext('2d').getImageData(0, 0, W, H));
    if (history.current.length > 30) history.current.shift();
  }
  function down(event) {
    const ctx = canvas.current.getContext('2d');
    const [x, y] = point(event);
    save();
    onDraw();
    if (tool === 'Fill') {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, W, H);
    } else if (tool === 'Stickers') {
      ctx.fillStyle = color;
      ctx.font = '56px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stickers[Math.floor(Math.random() * stickers.length)], x, y);
    } else {
      drawing.current = true;
      ctx.beginPath();
      ctx.moveTo(x, y);
      canvas.current.setPointerCapture(event.pointerId);
    }
  }
  function move(event) {
    if (!drawing.current) return;
    const ctx = canvas.current.getContext('2d');
    const [x, y] = point(event);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = tool === 'Eraser' ? PAD : color;
    ctx.lineWidth = tool === 'Brush' ? 14 : tool === 'Eraser' ? 28 : 4;
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  const up = () => { drawing.current = false; };

  return <canvas ref={canvas} width={W} height={H} className={'mug-pad' + (tool === 'Fill' || tool === 'Stickers' ? ' is-stamp' : '')}
    aria-label="Drawing area for your mug design"
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}/>;
}

export default function MugDrawing() {
  const [tool, setTool] = useState('Brush');
  const [color, setColor] = useState(colors[0]);
  const [mug, setMug] = useState('Classic');
  const [usedStickers, setUsedStickers] = useState(false);
  const [saved, setSaved] = useState(false);
  const pad = useRef(null);

  function saveDesign() {
    const link = document.createElement('a');
    link.download = 'my-a3det-fann-mug.png';
    link.href = pad.current.image();
    link.click();
    setSaved(true);
    notify('Design saved! Post it on your story and tag @a3detfann.');
  }
  function onDraw() {
    setSaved(false);
    if (tool === 'Stickers') setUsedStickers(true);
  }

  return (
    <div className="mug-page">
      <section className="mug-hero">
        <div className="pat pat-checker" style={{ '--c': '#ffffff' }}/>
        <div className="mug-hero-inner">
          <Art w={545} h={550} className="mug-art">
            <Piece src={img('scallop-green-big')} x={4} y={4} w={534} h={542} className="spin-slow"/>
            <Piece x={64.7} y={66} w={402.8} h={421.6} className="mug-card"><span/></Piece>
            <Piece src={img('mug-cup')} x={30} y={24.6} w={513} h={513} className="mug-cup"/>
          </Art>
          <div className="mug-intro">
            <h1>Your Mug,<span>Your Rules</span></h1>
            <ol>
              {[['Pick Your Mug', 'tape-yellow'], ['Paint Your Design Digitally', 'tape-pink'], ['Post it and Tag Us!', 'tape-mint']].map(([text, tape], i) =>
                <li key={text}><b>{i + 1}</b><span><img src={img(tape)} alt=""/><em>{text}</em></span></li>)}
            </ol>
            <a className="button" href="#draw">Start Designing</a>
          </div>
        </div>
      </section>

      <section id="draw" className="mug-studio">
        <div className="pat pat-grid" style={{ '--c': '#ffffff99' }}/>
        <div className="torn-edge"/>
        <div className="mug-studio-inner">
          <div className="panel" data-reveal>
            <h2 className="panel-title">Draw Your Design</h2>
            <div className="choices" role="toolbar" aria-label="Drawing tools">{tools.map(t =>
              <button key={t} type="button" className="pill choice mug-tool" aria-pressed={tool === t} onClick={() => setTool(t)}>{t}</button>)}</div>
            <DrawingPad tool={tool} color={color} padRef={pad} onDraw={onDraw}/>

            <h2 className="panel-title mug-gap">Colors</h2>
            <div className="mug-colors">
              <div role="radiogroup" aria-label="Colour">{colors.map(c =>
                <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={'Colour ' + c}
                  style={{ background: c }} onClick={() => setColor(c)}/>)}</div>
              <div className="choices">
                <button type="button" className="pill choice mug-small" onClick={() => pad.current.undo()}>Undo</button>
                <button type="button" className="pill choice mug-small" onClick={() => pad.current.clear()}>Clear</button>
              </div>
            </div>

            <h2 className="panel-title mug-gap">Pick a Mug</h2>
            <div className="choices">{mugs.map(m =>
              <button key={m} type="button" className="pill choice" aria-pressed={mug === m} onClick={() => setMug(m)}>{m}</button>)}</div>
          </div>

          <Ticket subtitle="Your Mug" className="mug-ticket" rows={[
            ['Mug', mug], ['Design', usedStickers ? 'Stickers' : 'Hand Drawn'], ['Qty', '1'],
          ]}>
            <button className="button" type="button" onClick={saveDesign}>{saved ? 'Saved!' : 'Save Design'}</button>
          </Ticket>
        </div>
      </section>

      <section className="mug-steps edge-scallop-top">
        <div className="pat pat-gingham" style={{ '--c': '#9bc5ae42' }}/>
        <Title top="Mug Art" bottom="Steps"/>
        <StepCards labels={['Choose a Mug', 'Paint on it in the Website', 'Post it on your Story', 'Have a Chance to Win']}/>
      </section>
    </div>
  );
}
