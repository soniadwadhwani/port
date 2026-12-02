export default function EnrolMeJourneyBoard({ Artwork, boxes, height, graphStart, onSelect, onGraph }) {
  return <div className="enrolme-journey-board" style={{
    '--map-height': `${height}px`,
    '--map-notes-height': `${height * graphStart}px`,
    '--map-graph-height': `${height * (1 - graphStart)}px`,
  }}>
    <div className="enrolme-journey-board-notes">
      <div className="enrolme-journey-source">
        <Artwork />
        {boxes.map((box, index) => {
          const text = box.text?.replace(/\s+/g, ' ').trim()
          const showText = text && box.y >= 8
          return <button type="button" key={index}
            className={showText ? 'enrolme-map-hotspot enrolme-map-note' : 'enrolme-map-hotspot'}
            style={{
              left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%`,
              '--map-note-paper': box.color,
              '--map-note-lines': Math.max(1, Math.floor((height * box.h / 100 - 4) / 10)),
            }}
            aria-label={text ? `Read: ${text}` : `Expand journey box ${index + 1}`}
            onClick={() => onSelect(box)}>
            {showText && <span aria-hidden="true">{text}</span>}
          </button>
        })}
      </div>
    </div>
    <button type="button" className="enrolme-journey-graph-preview" aria-label="Expand the feelings graph" onClick={onGraph}>
      <span className="enrolme-journey-source" aria-hidden="true"><Artwork decorative /></span>
    </button>
  </div>
}
