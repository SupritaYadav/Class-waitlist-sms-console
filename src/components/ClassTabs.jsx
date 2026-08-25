export default function ClassTabs({ classes, selectedId, onSelect }) {
  return (
    <div className="class-tabs" role="tablist" aria-label="Classes">
      {classes.map((cls) => {
        const waiting = cls.waitlist.filter((w) => w.status === 'waiting' || w.status === 'failed').length;
        const isActive = cls.id === selectedId;
        return (
          <button
            key={cls.id}
            type="button"
            role="tab"
            id={`tab-${cls.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${cls.id}`}
            className={isActive ? 'class-tab class-tab--active' : 'class-tab'}
            onClick={() => onSelect(cls.id)}
          >
            <span className="class-tab__name">{cls.name}</span>
            {waiting > 0 && <span className="class-tab__count">{waiting}</span>}
          </button>
        );
      })}
    </div>
  );
}
