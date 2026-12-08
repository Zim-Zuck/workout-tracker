/* @ds-bundle: {"format":4,"namespace":"KunWorkoutsDesignSystem_151dac","components":[{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"PrimaryButton","sourcePath":"components/actions/PrimaryButton.jsx"},{"name":"PrimaryCircleButton","sourcePath":"components/actions/PrimaryCircleButton.jsx"},{"name":"SecondaryButton","sourcePath":"components/actions/SecondaryButton.jsx"},{"name":"Spinner","sourcePath":"components/actions/Spinner.jsx"},{"name":"TextLink","sourcePath":"components/actions/TextLink.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"EmptyState","sourcePath":"components/core/EmptyState.jsx"},{"name":"GlassCard","sourcePath":"components/core/GlassCard.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Skeleton","sourcePath":"components/core/Skeleton.jsx"},{"name":"PRBadge","sourcePath":"components/data/PRBadge.jsx"},{"name":"PRHighlight","sourcePath":"components/data/PRHighlight.jsx"},{"name":"StatBlock","sourcePath":"components/data/StatBlock.jsx"},{"name":"StatRow","sourcePath":"components/data/StatRow.jsx"},{"name":"WeekStrip","sourcePath":"components/data/WeekStrip.jsx"},{"name":"FeedGroup","sourcePath":"components/feed/FeedGroup.jsx"},{"name":"FeedItem","sourcePath":"components/feed/FeedItem.jsx"},{"name":"NewItemsPill","sourcePath":"components/feed/NewItemsPill.jsx"},{"name":"ResumePill","sourcePath":"components/navigation/ResumePill.jsx"},{"name":"TabBar","sourcePath":"components/navigation/TabBar.jsx"},{"name":"BottomSheet","sourcePath":"components/overlays/BottomSheet.jsx"},{"name":"SheetAction","sourcePath":"components/overlays/SheetAction.jsx"},{"name":"UndoToast","sourcePath":"components/overlays/UndoToast.jsx"},{"name":"Pill","sourcePath":"components/pills/Pill.jsx"},{"name":"SegmentedPills","sourcePath":"components/pills/SegmentedPills.jsx"},{"name":"SegmentedTrack","sourcePath":"components/pills/SegmentedTrack.jsx"},{"name":"StaticPill","sourcePath":"components/pills/StaticPill.jsx"},{"name":"ExerciseCard","sourcePath":"components/workout/ExerciseCard.jsx"},{"name":"SetRow","sourcePath":"components/workout/SetRow.jsx"},{"name":"SetRowHeader","sourcePath":"components/workout/SetRowHeader.jsx"}],"sourceHashes":{"components/actions/IconButton.jsx":"7631af20db94","components/actions/PrimaryButton.jsx":"47b585990075","components/actions/PrimaryCircleButton.jsx":"9c9c88a3f9c3","components/actions/SecondaryButton.jsx":"76d94796deac","components/actions/Spinner.jsx":"d4a6ddfc074a","components/actions/TextLink.jsx":"799317607b63","components/core/Avatar.jsx":"bed6e57de8e4","components/core/EmptyState.jsx":"a5516b42eeab","components/core/GlassCard.jsx":"6262aebbb380","components/core/Icon.jsx":"6c2d705c5902","components/core/Skeleton.jsx":"79b37f56bda6","components/data/PRBadge.jsx":"450d3974af8f","components/data/PRHighlight.jsx":"3d588b376cb2","components/data/StatBlock.jsx":"67174c9fd062","components/data/StatRow.jsx":"74917bb0820c","components/data/WeekStrip.jsx":"6adfc4edd96e","components/feed/FeedGroup.jsx":"dad1d85e159a","components/feed/FeedItem.jsx":"73bebbf12551","components/feed/NewItemsPill.jsx":"d85fd7bd4e37","components/navigation/ResumePill.jsx":"9c2b7fcce905","components/navigation/TabBar.jsx":"640d7b932b6b","components/overlays/BottomSheet.jsx":"60573e8f9f1a","components/overlays/SheetAction.jsx":"370d84e25744","components/overlays/UndoToast.jsx":"282fc79cd82d","components/pills/Pill.jsx":"0488f13eba4f","components/pills/SegmentedPills.jsx":"0038fe3d3529","components/pills/SegmentedTrack.jsx":"10b8d1d2939e","components/pills/StaticPill.jsx":"1c4711eb8006","components/workout/ExerciseCard.jsx":"e1bc86942e65","components/workout/SetRow.jsx":"5372f1227473","components/workout/SetRowHeader.jsx":"adb07b55cd0e","explorations/charts.jsx":"68ebf2833c51","explorations/pickers.jsx":"91133e9dffe2","explorations/shared.jsx":"044f1d2dd4de","ui_kits/app/App.jsx":"fc8bbf0e36dc","ui_kits/app/CommunityScreen.jsx":"9a9a2b5a9184","ui_kits/app/TodayScreen.jsx":"dbf8c6cf657e","ui_kits/app/WorkoutScreen.jsx":"193000cb3e0e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.KunWorkoutsDesignSystem_151dac = window.KunWorkoutsDesignSystem_151dac || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Spinner.jsx
try { (() => {
function Spinner({
  tone = 'light',
  size = 16
}) {
  return /*#__PURE__*/React.createElement("span", {
    role: "status",
    "aria-label": "Loading",
    className: 'kw-spinner' + (tone === 'dark' ? ' kw-spinner--dark' : ''),
    style: {
      width: size,
      height: size
    }
  });
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/actions/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TextLink({
  children,
  disabled = false,
  tone = 'neutral',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    className: 'kw-link' + (tone === 'danger' ? ' kw-link--danger' : '') + ' ' + className
  }, rest), children);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/core/GlassCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function GlassCard({
  as: Tag = 'div',
  variant = 'card',
  blur = false,
  interactive = false,
  disabled = false,
  className = '',
  style,
  children,
  ...rest
}) {
  const cls = ['kw-glass', variant === 'inset' && 'kw-glass--inset', variant === 'hero' && 'kw-glass--hero', blur && 'kw-blur', interactive && !disabled && 'kw-interactive', disabled && 'kw-disabled', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    style: style,
    "aria-disabled": disabled || undefined
  }, rest), children);
}
Object.assign(__ds_scope, { GlassCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/GlassCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ALIAS = {
  LineChart: ['ChartLine'],
  ChartLine: ['LineChart'],
  MoreVertical: ['EllipsisVertical'],
  MoreHorizontal: ['Ellipsis'],
  Ellipsis: ['MoreHorizontal'],
  EllipsisVertical: ['MoreVertical']
};
function findIcon(name) {
  const set = typeof window !== 'undefined' && window.lucide && window.lucide.icons || {};
  if (set[name]) return set[name];
  const alts = ALIAS[name] || [];
  for (const a of alts) if (set[a]) return set[a];
  return null;
}
// Lucide glyph by PascalCase name ("Check", "Trophy"), or a component/element passed straight through.
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  className = '',
  style,
  ...rest
}) {
  if (!name) return null;
  if (typeof name === 'function') return React.createElement(name, {
    size,
    strokeWidth,
    className,
    style,
    ...rest
  });
  if (React.isValidElement(name)) return name;
  const node = findIcon(name);
  const kids = !node ? [] : node[0] === 'svg' ? node[2] : node;
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className,
    style: {
      flexShrink: 0,
      ...style
    },
    "aria-hidden": "true"
  }, rest), kids.map(([tag, attrs], i) => React.createElement(tag, {
    ...attrs,
    key: i
  })));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  tone = 'neutral',
  size = 20,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    className: 'kw-iconbtn' + (tone === 'danger' ? ' kw-iconbtn--danger' : '') + ' ' + className
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/PrimaryButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PrimaryButton({
  children,
  icon,
  loading = false,
  disabled = false,
  full = false,
  size = 'base',
  className = '',
  ...rest
}) {
  const cls = ['kw-btn', 'kw-btn--primary', size === 'lg' && 'kw-btn--lg', full && 'kw-btn--full', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled || loading,
    "aria-busy": loading || undefined,
    className: cls
  }, rest), loading ? /*#__PURE__*/React.createElement(__ds_scope.Spinner, {
    tone: "dark"
  }) : icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    strokeWidth: 2.2
  }) : null, children);
}
Object.assign(__ds_scope, { PrimaryButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/PrimaryButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/PrimaryCircleButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PrimaryCircleButton({
  icon = 'ArrowRight',
  label,
  loading = false,
  disabled = false,
  size = 88,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled || loading,
    "aria-label": label,
    "aria-busy": loading || undefined,
    className: "kw-circle",
    style: {
      width: size,
      height: size
    }
  }, rest), loading ? /*#__PURE__*/React.createElement(__ds_scope.Spinner, {
    tone: "dark"
  }) : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.3),
    strokeWidth: 2
  }));
}
Object.assign(__ds_scope, { PrimaryCircleButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/PrimaryCircleButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/SecondaryButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SecondaryButton({
  children,
  icon,
  loading = false,
  disabled = false,
  full = false,
  tone = 'neutral',
  className = '',
  ...rest
}) {
  const cls = ['kw-btn', 'kw-btn--secondary', tone === 'danger' && 'kw-btn--danger', full && 'kw-btn--full', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled || loading,
    "aria-busy": loading || undefined,
    className: cls
  }, rest), loading ? /*#__PURE__*/React.createElement(__ds_scope.Spinner, null) : icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 17,
    strokeWidth: 2.2
  }) : null, children);
}
Object.assign(__ds_scope, { SecondaryButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/SecondaryButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function Avatar({
  profile,
  size = 32,
  className = '',
  loading = false
}) {
  const name = (profile && (profile.display_name || profile.username) || '').trim();
  const initial = name.charAt(0).toUpperCase();
  const box = {
    width: size,
    height: size
  };
  if (loading) return /*#__PURE__*/React.createElement("span", {
    className: 'skeleton ' + className,
    style: {
      ...box,
      display: 'block',
      borderRadius: 9999
    }
  });
  if (profile && profile.avatar_url) return /*#__PURE__*/React.createElement("img", {
    src: profile.avatar_url,
    alt: "",
    style: box,
    className: 'kw-avatar ' + className
  });
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    className: 'kw-avatar ' + className,
    style: {
      ...box,
      fontSize: Math.round(size * 0.4)
    }
  }, initial || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "User",
    size: Math.round(size * 0.5)
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/EmptyState.jsx
try { (() => {
function EmptyState({
  icon,
  title,
  body,
  action = null,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'kw-empty ' + className
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "kw-empty__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 24,
    strokeWidth: 1.8
  })), /*#__PURE__*/React.createElement("h2", {
    className: "t-body w-semibold",
    style: {
      margin: 0,
      color: 'var(--c-ink)'
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      margin: 'var(--space-sm) 0 0',
      color: 'var(--c-ink-secondary)',
      maxWidth: '34ch'
    }
  }, body), action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-lg)'
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/core/Skeleton.jsx
try { (() => {
const RADII = {
  row: 'var(--radius-row)',
  pill: '9999px',
  card: 'var(--radius-card)',
  control: 'var(--radius-control)'
};
function Skeleton({
  w = '100%',
  h = 16,
  radius = 'row',
  className = '',
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    className: 'skeleton ' + className,
    style: {
      display: 'block',
      width: w,
      height: h,
      borderRadius: RADII[radius],
      ...style
    }
  });
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/data/PRBadge.jsx
try { (() => {
const KINDS = {
  weight: {
    label: 'Weight PR',
    hint: 'Heaviest bar yet'
  },
  reps: {
    label: 'Reps PR',
    hint: 'Most reps at this weight'
  },
  volume: {
    label: 'Volume PR',
    hint: 'Most work in one session'
  }
};
function PRBadge({
  kind = 'weight',
  value,
  delta,
  size = 'base',
  className = ''
}) {
  const k = KINDS[kind] || KINDS.weight;
  const sm = size === 'sm';
  return /*#__PURE__*/React.createElement("span", {
    title: k.hint,
    className: 'kw-prbadge' + (sm ? ' kw-prbadge--sm' : '') + ' ' + className
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Trophy",
    size: sm ? 12 : 14,
    strokeWidth: 2.4
  }), k.label, value != null && /*#__PURE__*/React.createElement("span", {
    className: "tabular"
  }, "\xB7 ", value), delta != null && /*#__PURE__*/React.createElement("span", {
    className: "tabular"
  }, "\xB7 +", delta));
}
Object.assign(__ds_scope, { PRBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/PRBadge.jsx", error: String((e && e.message) || e) }); }

// components/data/PRHighlight.jsx
try { (() => {
function PRHighlight({
  children,
  onClick,
  className = ''
}) {
  const Tag = onClick ? 'button' : 'div';
  return /*#__PURE__*/React.createElement(Tag, {
    type: onClick ? 'button' : undefined,
    onClick: onClick,
    className: 'kw-prhl ' + className,
    style: onClick ? {
      minHeight: 44,
      cursor: 'pointer'
    } : undefined
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Trophy",
    size: 15,
    strokeWidth: 2.4
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, children));
}
Object.assign(__ds_scope, { PRHighlight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/PRHighlight.jsx", error: String((e && e.message) || e) }); }

// components/data/StatBlock.jsx
try { (() => {
const TONES = {
  default: 'var(--c-ink)',
  done: 'var(--c-done)',
  pr: 'var(--c-pr)'
};
function StatBlock({
  value,
  label,
  tone = 'default',
  align = 'left',
  size = 'base',
  loading = false,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: 'kw-stat' + (align === 'center' ? ' kw-stat--center' : '') + ' ' + className
  }, loading ? /*#__PURE__*/React.createElement(__ds_scope.Skeleton, {
    h: size === 'lg' ? 30 : 20,
    w: size === 'lg' ? 72 : 48,
    radius: "control"
  }) : /*#__PURE__*/React.createElement("span", {
    className: (size === 'lg' ? 't-title' : 't-body') + ' w-semibold tabular',
    style: {
      color: TONES[tone]
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    className: "t-micro",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/data/StatRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function StatRow({
  items,
  loading = false,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'grid',
      gap: 'var(--space-md)',
      gridTemplateColumns: 'repeat(' + items.length + ', minmax(0, 1fr))'
    }
  }, items.map(it => /*#__PURE__*/React.createElement(__ds_scope.StatBlock, _extends({
    key: it.label
  }, it, {
    align: "center",
    loading: loading
  }))));
}
Object.assign(__ds_scope, { StatRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatRow.jsx", error: String((e && e.message) || e) }); }

// components/data/WeekStrip.jsx
try { (() => {
const INITIALS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const sod = ms => {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
function WeekStrip({
  days,
  today = Date.now(),
  onSelect,
  selectedDate = null,
  className = ''
}) {
  const t = sod(today);
  return /*#__PURE__*/React.createElement("ul", {
    className: 'kw-week ' + className
  }, days.map((d, i) => {
    const day = sod(d.date),
      isToday = day === t,
      future = day > t;
    const Tag = onSelect ? 'button' : 'div';
    const cls = ['kw-day', d.trained ? 'kw-day--trained' : isToday && 'kw-day--today', future && 'kw-day--future'].filter(Boolean).join(' ');
    return /*#__PURE__*/React.createElement("li", {
      key: d.date
    }, /*#__PURE__*/React.createElement(Tag, {
      type: onSelect ? 'button' : undefined,
      onClick: onSelect ? () => onSelect(d.date) : undefined,
      "aria-current": isToday ? 'date' : undefined,
      className: cls,
      style: selectedDate != null && sod(selectedDate) === day ? {
        boxShadow: '0 0 0 1px var(--c-focus)'
      } : undefined
    }, /*#__PURE__*/React.createElement("span", {
      className: "t-micro",
      style: {
        opacity: 0.7,
        letterSpacing: 0
      }
    }, INITIALS[i]), /*#__PURE__*/React.createElement("span", {
      className: "t-body w-semibold tabular"
    }, new Date(d.date).getDate())));
  }));
}
Object.assign(__ds_scope, { WeekStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/WeekStrip.jsx", error: String((e && e.message) || e) }); }

// components/feed/FeedGroup.jsx
try { (() => {
function FeedGroup({
  icon,
  headline,
  actors = [],
  timestamp,
  onExpand
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onExpand,
    className: "kw-feedrow",
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-md)',
      textAlign: 'left',
      background: 'none',
      border: 0,
      borderBottom: '1px solid var(--c-hairline)',
      color: 'inherit',
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexShrink: 0
    }
  }, actors.slice(0, 3).map((a, i) => /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    key: i,
    profile: a,
    size: 28,
    className: ""
  })).map((el, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      marginLeft: i ? -8 : 0,
      borderRadius: 9999,
      boxShadow: '0 0 0 1px var(--c-bg)'
    }
  }, el))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15,
    strokeWidth: 2.2,
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-secondary)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, headline)), /*#__PURE__*/React.createElement("time", {
    className: "t-micro tabular",
    style: {
      letterSpacing: 0,
      textTransform: 'none',
      color: 'var(--c-ink-tertiary)'
    }
  }, timestamp));
}
Object.assign(__ds_scope, { FeedGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/FeedGroup.jsx", error: String((e && e.message) || e) }); }

// components/feed/FeedItem.jsx
try { (() => {
const REGISTRY = {
  pr: {
    icon: 'Trophy',
    tone: 'pr',
    raised: false
  },
  workout: {
    icon: 'Dumbbell',
    tone: 'neutral',
    raised: false
  },
  workout_milestone: {
    icon: 'Target',
    tone: 'done',
    raised: true
  },
  streak: {
    icon: 'Flame',
    tone: 'done',
    raised: true
  },
  challenge_created: {
    icon: 'Swords',
    tone: 'neutral',
    raised: false
  },
  challenge_completed: {
    icon: 'Medal',
    tone: 'neutral',
    raised: false
  },
  friend_accepted: {
    icon: 'UserPlus',
    tone: 'neutral',
    raised: false
  },
  rank_change: {
    icon: 'TrendingUp',
    tone: 'neutral',
    raised: false
  },
  fallback: {
    icon: 'Dumbbell',
    tone: 'neutral',
    raised: false
  }
};
const TONE = {
  pr: 'var(--c-pr)',
  done: 'var(--c-done)',
  neutral: 'var(--c-ink-secondary)'
};
function FeedItem({
  event,
  actor,
  headline,
  detail = null,
  timestamp,
  reacted = false,
  onReact,
  action = null,
  grouped = null,
  onOpenActor
}) {
  const [pulse, setPulse] = React.useState(false);
  const r = REGISTRY[event.event_type] || REGISTRY.fallback;
  const cheer = () => {
    if (!reacted) {
      setPulse(true);
      setTimeout(() => setPulse(false), 220);
    }
    onReact && onReact();
  };
  const body = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    profile: actor,
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: r.icon,
    size: 15,
    strokeWidth: 2.2,
    style: {
      marginTop: 2,
      color: TONE[r.tone]
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      flex: 1,
      minWidth: 0,
      margin: 0,
      color: r.raised ? 'var(--c-ink)' : 'var(--c-ink-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: r.raised ? {
      fontWeight: 600
    } : undefined
  }, headline), grouped && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, " ", grouped)), /*#__PURE__*/React.createElement("time", {
    className: "t-micro tabular",
    style: {
      letterSpacing: 0,
      textTransform: 'none',
      color: 'var(--c-ink-tertiary)',
      flexShrink: 0
    }
  }, timestamp)), detail && /*#__PURE__*/React.createElement("p", {
    className: "t-body w-semibold tabular",
    style: {
      margin: '4px 0 0 23px',
      color: TONE[r.tone]
    }
  }, detail), (onReact || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 'var(--space-sm) 0 0 23px',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)'
    }
  }, onReact && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-cheer",
    "aria-pressed": reacted,
    "aria-label": reacted ? 'Remove your cheer' : 'Cheer this',
    onClick: cheer
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Flame",
    size: 14,
    strokeWidth: 2.4,
    className: pulse ? 'anim-cheer' : ''
  }), event.reaction_count > 0 && /*#__PURE__*/React.createElement("span", {
    className: "tabular"
  }, event.reaction_count)), action)));
  return r.raised ? /*#__PURE__*/React.createElement(__ds_scope.GlassCard, {
    style: {
      padding: 'var(--space-base)'
    }
  }, body) : /*#__PURE__*/React.createElement("div", {
    className: "kw-feedrow"
  }, body);
}
Object.assign(__ds_scope, { FeedItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/FeedItem.jsx", error: String((e && e.message) || e) }); }

// components/feed/NewItemsPill.jsx
try { (() => {
function NewItemsPill({
  count,
  onClick
}) {
  if (!count) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    className: "kw-newpill anim-rise"
  }, count, " new"));
}
Object.assign(__ds_scope, { NewItemsPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feed/NewItemsPill.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ResumePill.jsx
try { (() => {
function ResumePill({
  splitName,
  currentExercise,
  elapsed,
  onResume
}) {
  const text = ['In progress', splitName, currentExercise, elapsed].filter(Boolean).join(' · ');
  return /*#__PURE__*/React.createElement("div", {
    className: "kw-resume"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onResume,
    className: "kw-blur"
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 8,
      height: 8,
      borderRadius: 9999,
      background: 'var(--c-done)',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold",
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: 'left',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, text), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 44,
      height: 44,
      borderRadius: 9999,
      background: 'var(--c-primary)',
      color: 'var(--c-on-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ArrowRight",
    size: 19,
    strokeWidth: 2.2
  }))));
}
Object.assign(__ds_scope, { ResumePill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ResumePill.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabBar.jsx
try { (() => {
const TABS = [{
  id: 'today',
  label: 'Today',
  icon: 'CalendarCheck'
}, {
  id: 'history',
  label: 'History',
  icon: 'History'
}, {
  id: 'progress',
  label: 'Progress',
  icon: 'LineChart'
}, {
  id: 'social',
  label: 'Community',
  icon: 'Users'
}, {
  id: 'settings',
  label: 'Settings',
  icon: 'SlidersHorizontal'
}];
function TabBar({
  current = 'today',
  onChange,
  workoutActive = false,
  badges = {}
}) {
  return /*#__PURE__*/React.createElement("nav", {
    role: "tablist",
    "aria-label": "Primary",
    className: "kw-tabbar kw-blur-chrome"
  }, /*#__PURE__*/React.createElement("ul", null, TABS.map(t => {
    const on = current === t.id,
      badge = badges[t.id] || 0;
    return /*#__PURE__*/React.createElement("li", {
      key: t.id
    }, /*#__PURE__*/React.createElement("button", {
      role: "tab",
      type: "button",
      "aria-selected": on,
      className: "kw-tab",
      onClick: () => onChange && onChange(t.id)
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 21,
      strokeWidth: on ? 2.2 : 1.8
    }), /*#__PURE__*/React.createElement("span", {
      className: "t-micro",
      style: {
        letterSpacing: 0,
        textTransform: 'none'
      }
    }, t.label), t.id === 'today' && workoutActive && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      className: "kw-tab__dot"
    }), badge > 0 && /*#__PURE__*/React.createElement("span", {
      className: "kw-tab__badge"
    }, badge > 9 ? '9+' : badge)));
  })));
}
Object.assign(__ds_scope, { TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabBar.jsx", error: String((e && e.message) || e) }); }

// components/overlays/BottomSheet.jsx
try { (() => {
function BottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className = ''
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose && onClose();
    };
    document.addEventListener('keydown', onKey);
    if (ref.current) ref.current.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "kw-sheet-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kw-sheet-scrim anim-fade",
    onClick: onClose,
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": title ? 'kw-sheet-title' : undefined,
    tabIndex: -1,
    className: 'kw-sheet kw-blur anim-sheet ' + className
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: 'var(--space-md) 0 var(--space-sm)'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 9999,
      background: 'rgba(246,238,240,.25)'
    }
  })), (title || description) && /*#__PURE__*/React.createElement("header", {
    style: {
      padding: '0 var(--space-lg) var(--space-md)'
    }
  }, title && /*#__PURE__*/React.createElement("h2", {
    id: "kw-sheet-title",
    className: "t-body w-semibold",
    style: {
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      margin: 'var(--space-xs) 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, description)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 var(--space-lg) var(--space-lg)',
      maxHeight: '70vh',
      overflowY: 'auto'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-sm) var(--space-lg) var(--space-lg)',
      borderTop: '1px solid var(--c-hairline)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { BottomSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/BottomSheet.jsx", error: String((e && e.message) || e) }); }

// components/overlays/SheetAction.jsx
try { (() => {
function SheetAction({
  icon,
  label,
  hint,
  tone = 'neutral',
  disabled = false,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: onClick,
    className: 'kw-sheetaction' + (tone === 'danger' ? ' kw-sheetaction--danger' : '')
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 19,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-body w-semibold",
    style: {
      display: 'block'
    }
  }, label), hint && /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      display: 'block',
      color: 'var(--c-ink-tertiary)',
      marginTop: 2
    }
  }, hint)));
}
Object.assign(__ds_scope, { SheetAction });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/SheetAction.jsx", error: String((e && e.message) || e) }); }

// components/overlays/UndoToast.jsx
try { (() => {
function UndoToast({
  message,
  onUndo,
  tone = 'neutral',
  bottom = 'calc(var(--layout-tab-bar) + var(--space-md))'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      bottom,
      zIndex: 50,
      display: 'flex',
      justifyContent: 'center',
      padding: '0 var(--space-base)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: 'kw-toast anim-rise' + (tone === 'danger' ? ' kw-toast--danger' : ''),
    style: {
      pointerEvents: 'auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold",
    style: {
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, message), onUndo && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-toast__undo",
    onClick: onUndo
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Undo2",
    size: 15,
    strokeWidth: 2.4
  }), " Undo")));
}
Object.assign(__ds_scope, { UndoToast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlays/UndoToast.jsx", error: String((e && e.message) || e) }); }

// components/pills/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Pill({
  children,
  selected = false,
  disabled = false,
  size = 'base',
  tone = 'neutral',
  className = '',
  ...rest
}) {
  const cls = ['kw-pill', size === 'sm' && 'kw-pill--sm', tone === 'neutral' && selected && 'kw-pill--selected', tone !== 'neutral' && 'kw-tone--' + tone, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    "aria-pressed": tone === 'neutral' ? selected : undefined,
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pills/Pill.jsx", error: String((e && e.message) || e) }); }

// components/pills/SegmentedPills.jsx
try { (() => {
function SegmentedPills({
  value,
  onChange,
  options,
  size = 'base',
  ariaLabel,
  className = ''
}) {
  const onKeyDown = e => {
    const i = options.findIndex(o => o.value === value);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = options[(i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length];
      onChange && onChange(next.value);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-label": ariaLabel,
    onKeyDown: onKeyDown,
    className: 'kw-segpills ' + className
  }, options.map(o => /*#__PURE__*/React.createElement(__ds_scope.Pill, {
    key: o.value,
    role: "tab",
    "aria-selected": value === o.value,
    tabIndex: value === o.value ? 0 : -1,
    size: size,
    selected: value === o.value,
    disabled: o.disabled,
    onClick: () => onChange && onChange(o.value)
  }, o.label)));
}
Object.assign(__ds_scope, { SegmentedPills });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pills/SegmentedPills.jsx", error: String((e && e.message) || e) }); }

// components/pills/SegmentedTrack.jsx
try { (() => {
function SegmentedTrack({
  value,
  onChange,
  options,
  ariaLabel,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    "aria-label": ariaLabel,
    className: 'kw-track ' + className
  }, options.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    role: "tab",
    type: "button",
    "aria-selected": value === o.value,
    onClick: () => onChange && onChange(o.value)
  }, o.label)));
}
Object.assign(__ds_scope, { SegmentedTrack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pills/SegmentedTrack.jsx", error: String((e && e.message) || e) }); }

// components/pills/StaticPill.jsx
try { (() => {
function StaticPill({
  children,
  tone = 'neutral',
  className = ''
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: 'kw-static' + (tone !== 'neutral' ? ' kw-tone--' + tone : '') + ' ' + className,
    style: tone !== 'neutral' ? {
      border: '1px solid'
    } : undefined
  }, children);
}
Object.assign(__ds_scope, { StaticPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/pills/StaticPill.jsx", error: String((e && e.message) || e) }); }

// components/workout/SetRow.jsx
try { (() => {
const TAG = {
  warmup: 'W',
  drop: 'D',
  failure: 'F'
};
function Val({
  onClick,
  label,
  value,
  muted,
  unit
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-setval",
    onClick: onClick,
    "aria-label": label
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-title w-semibold tabular",
    style: {
      color: muted ? 'var(--c-ink-tertiary)' : 'var(--c-ink)',
      opacity: muted ? 0.6 : 1
    }
  }, value == null ? '—' : value), /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, unit));
}
function SetRow({
  number,
  set,
  weightLabel,
  repsLabel,
  placeholderWeight = null,
  placeholderReps = null,
  onEditWeight,
  onEditReps,
  onToggleComplete,
  onOpenMenu,
  disabled = false
}) {
  const tag = TAG[set.type],
    done = !!set.completed;
  const hasW = set.weightKg > 0,
    hasR = (set.reps || 0) > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: 'kw-setrow' + (done ? ' kw-setrow--done' : '') + (disabled ? ' kw-disabled' : '')
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold tabular",
    style: {
      textAlign: 'center',
      color: tag ? 'var(--c-ink-tertiary)' : done ? 'var(--c-done)' : 'var(--c-ink-secondary)'
    }
  }, tag || number), /*#__PURE__*/React.createElement(Val, {
    onClick: onEditWeight,
    label: 'Weight ' + (hasW ? weightLabel : 'not set'),
    value: hasW ? weightLabel : placeholderWeight,
    muted: !hasW,
    unit: "kg"
  }), /*#__PURE__*/React.createElement(Val, {
    onClick: onEditReps,
    label: 'Reps ' + (hasR ? set.reps : 'not set'),
    value: hasR ? repsLabel : placeholderReps,
    muted: !hasR,
    unit: "reps"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-check",
    onClick: onToggleComplete,
    "aria-pressed": done,
    "aria-label": done ? 'Mark set incomplete' : 'Complete set'
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Check",
    size: 15,
    strokeWidth: 3
  }))), onOpenMenu ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-iconbtn",
    style: {
      color: 'var(--c-ink-tertiary)',
      marginRight: -8
    },
    onClick: onOpenMenu,
    "aria-label": "Set options"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "MoreHorizontal",
    size: 18
  })) : /*#__PURE__*/React.createElement("span", null));
}
Object.assign(__ds_scope, { SetRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/workout/SetRow.jsx", error: String((e && e.message) || e) }); }

// components/workout/SetRowHeader.jsx
try { (() => {
function SetRowHeader() {
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    className: "t-micro",
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--set-grid)',
      alignItems: 'center',
      gap: 'var(--space-md)',
      padding: '0 var(--space-sm) var(--space-md)',
      color: 'var(--c-ink-tertiary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'center'
    }
  }, "Set"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'center'
    }
  }, "Weight"), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'center'
    }
  }, "Reps"), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null));
}
Object.assign(__ds_scope, { SetRowHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/workout/SetRowHeader.jsx", error: String((e && e.message) || e) }); }

// components/workout/ExerciseCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ExerciseCard({
  exercise,
  sets = [],
  prevLine,
  targetLine,
  prs = [],
  skipped = false,
  onAddSet,
  onOpenMenu,
  onSkip,
  onRestore
}) {
  const [dx, setDx] = React.useState(0);
  const start = React.useRef({
    x: 0,
    y: 0
  });
  const swiping = React.useRef(false);
  const REVEAL = 96;
  if (skipped) {
    return /*#__PURE__*/React.createElement(__ds_scope.GlassCard, {
      variant: "inset",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        padding: '0 var(--space-base)',
        minHeight: 56
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "t-body",
      style: {
        flex: 1,
        minWidth: 0,
        color: 'var(--c-ink-tertiary)',
        textDecoration: 'line-through',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, exercise.name), /*#__PURE__*/React.createElement("span", {
      className: "t-label w-semibold",
      style: {
        color: 'var(--c-ink-tertiary)'
      }
    }, "Skipped"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "kw-textbtn",
      style: {
        color: 'var(--c-ink)'
      },
      onClick: onRestore
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "RotateCcw",
      size: 15,
      strokeWidth: 2.2
    }), " Restore"));
  }
  const onTouchStart = e => {
    const t = e.touches[0];
    start.current = {
      x: t.clientX,
      y: t.clientY
    };
    swiping.current = false;
  };
  const onTouchMove = e => {
    const t = e.touches[0],
      mx = t.clientX - start.current.x,
      my = t.clientY - start.current.y;
    if (!swiping.current) {
      if (Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) * 1.5) swiping.current = true;else return;
    }
    setDx(Math.min(0, Math.max(-REVEAL - 24, mx)));
  };
  const onTouchEnd = () => {
    if (swiping.current) setDx(dx < -REVEAL * 0.55 ? -REVEAL : 0);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-card)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setDx(0);
      onSkip && onSkip();
    },
    className: "t-label w-semibold",
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 0,
      width: REVEAL,
      border: 0,
      background: 'var(--c-glass-inset)',
      color: 'var(--c-ink)',
      opacity: dx < -4 ? 1 : 0,
      cursor: 'pointer'
    }
  }, "Skip"), /*#__PURE__*/React.createElement("div", {
    onTouchStart: onTouchStart,
    onTouchMove: onTouchMove,
    onTouchEnd: onTouchEnd,
    style: {
      transform: 'translate3d(' + dx + 'px,0,0)',
      transition: swiping.current ? 'none' : 'transform var(--motion-slow) var(--motion-ease)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.GlassCard, {
    as: "section",
    "aria-label": exercise.name,
    style: {
      padding: 'var(--space-base)'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "t-body w-semibold",
    style: {
      margin: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, exercise.name), exercise.equipment && /*#__PURE__*/React.createElement("p", {
    className: "t-micro",
    style: {
      margin: '2px 0 0',
      color: 'var(--c-ink-tertiary)'
    }
  }, exercise.equipment), prevLine && /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      margin: 'var(--space-sm) 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, "Prev "), prevLine), targetLine && /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      margin: '2px 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, "Target "), targetLine), prs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-xs)',
      marginTop: 'var(--space-sm)'
    }
  }, prs.map(p => /*#__PURE__*/React.createElement(__ds_scope.PRBadge, _extends({
    key: p.kind,
    size: "sm"
  }, p))))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-iconbtn",
    style: {
      margin: '-8px -8px 0 0',
      color: 'var(--c-ink-tertiary)'
    },
    onClick: onOpenMenu,
    "aria-label": 'Options for ' + exercise.name
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "MoreVertical",
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-base)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SetRowHeader, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)'
    }
  }, sets.map(s => /*#__PURE__*/React.createElement(__ds_scope.SetRow, _extends({
    key: s.id
  }, s))))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAddSet,
    className: "kw-textbtn",
    style: {
      marginTop: 'var(--space-base)',
      width: '100%',
      justifyContent: 'center',
      borderRadius: 'var(--radius-row)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "Plus",
    size: 16,
    strokeWidth: 2.4
  }), " Add set"))));
}
Object.assign(__ds_scope, { ExerciseCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/workout/ExerciseCard.jsx", error: String((e && e.message) || e) }); }

// explorations/charts.jsx
try { (() => {
const WEEKS = [['17 Aug', 19.2], ['24 Aug', 22.4], ['31 Aug', 18.6], ['7 Sep', 24.1], ['14 Sep', 26.0], ['21 Sep', 25.1], ['28 Sep', 11.0], ['5 Oct', 5.5]];
const MUSCLE = [['Biceps', 21], ['Triceps', 15.7], ['Shoulders', 11.6], ['Back', 11.2], ['Quads', 10.7], ['Chest', 8.8], ['Glutes', 8.2], ['Hamstrings', 2.3]];
const REPS = [['1–5', 23], ['6–9', 131], ['10–14', 60], ['15+', 3]];
const AVG = WEEKS.slice(0, 7).reduce((a, w) => a + w[1], 0) / 7;
const INK = a => 'rgba(246,238,240,' + a + ')';
function Sec({
  title,
  sub,
  right,
  children
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "t-micro",
    style: {
      margin: 0,
      color: 'var(--c-ink-secondary)'
    }
  }, title), right), sub && /*#__PURE__*/React.createElement("p", {
    className: "t-label",
    style: {
      margin: '4px 0 0',
      color: 'var(--c-ink-tertiary)'
    }
  }, sub), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, children));
}
function Wrap({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '56px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-micro",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, "PROGRESS \xB7 8 WEEKS"), children);
}
function Readout({
  i
}) {
  const [l, v] = WEEKS[i],
    d = Math.round((v / AVG - 1) * 100);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "t-title tabular"
  }, v, " ", /*#__PURE__*/React.createElement("span", {
    className: "t-body",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, "t")), /*#__PURE__*/React.createElement("div", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, "Week of ", l, i === 7 ? ' · in progress' : '')), /*#__PURE__*/React.createElement("span", {
    className: "kw-static tabular"
  }, d > 0 ? '+' : '−', Math.abs(d), "% vs avg"));
}

/* ---- 2a: Glass bars ---- */
function ChartsA() {
  const [sel, setSel] = useState(7);
  const MAX = 30;
  return /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Sec, {
    title: "Weekly volume",
    sub: "Working sets only \u2014 warm-ups excluded."
  }, /*#__PURE__*/React.createElement(Readout, {
    i: sel
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 170,
      marginTop: 14
    }
  }, [0, 0.5, 1].map(f => /*#__PURE__*/React.createElement("div", {
    key: f,
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: f * 100 + '%',
      borderTop: '1px solid var(--c-hairline)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-micro tabular",
    style: {
      position: 'absolute',
      top: -14,
      left: 0,
      letterSpacing: 0,
      textTransform: 'none',
      color: 'var(--c-ink-tertiary)'
    }
  }, f * MAX, " t"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: AVG / MAX * 100 + '%',
      borderTop: '1px dashed ' + INK(0.45),
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-micro tabular",
    style: {
      position: 'absolute',
      right: 0,
      top: -17,
      letterSpacing: 0,
      textTransform: 'none',
      color: 'var(--c-ink-secondary)'
    }
  }, "avg ", AVG.toFixed(1), " t")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      padding: '0 0 0 2px'
    }
  }, WEEKS.map(([l, v], i) => /*#__PURE__*/React.createElement("button", {
    key: l,
    type: "button",
    onClick: () => setSel(i),
    "aria-label": l + ' ' + v + ' t',
    style: {
      flex: 1,
      height: v / MAX * 100 + '%',
      border: '1px solid ' + (i === sel ? 'transparent' : 'var(--c-glass-border)'),
      borderBottom: 0,
      borderRadius: '14px 14px 4px 4px',
      padding: 0,
      cursor: 'pointer',
      transformOrigin: 'bottom',
      animation: 'grow .7s var(--motion-ease) both',
      animationDelay: i * 60 + 'ms',
      background: i === sel ? 'linear-gradient(180deg,#fff,rgba(246,238,240,.55))' : 'linear-gradient(180deg,' + INK(0.5) + ',' + INK(0.06) + ')',
      boxShadow: i === sel ? '0 0 26px rgba(246,238,240,.35)' : 'inset 0 1px 0 ' + INK(0.35)
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 6
    }
  }, WEEKS.map(([l], i) => {
    const [d, m] = l.split(' ');
    const show = i === 0 || WEEKS[i - 1][0].split(' ')[1] !== m;
    return /*#__PURE__*/React.createElement("span", {
      key: l,
      className: "t-micro tabular",
      style: {
        flex: 1,
        textAlign: 'center',
        letterSpacing: 0,
        textTransform: 'none',
        lineHeight: 1.3,
        color: i === sel ? 'var(--c-ink)' : 'var(--c-ink-tertiary)'
      }
    }, d, /*#__PURE__*/React.createElement("br", null), show ? m : '\u00a0');
  }))), /*#__PURE__*/React.createElement(Sec, {
    title: "Volume by muscle group",
    sub: "Last 4 weeks."
  }, /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, MUSCLE.map(([n, v], i) => /*#__PURE__*/React.createElement("li", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      width: 76,
      color: i === 0 ? 'var(--c-ink)' : 'var(--c-ink-secondary)'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 12,
      borderRadius: 9999,
      background: 'var(--c-glass-inset)',
      border: '1px solid var(--c-glass-inset-border)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: '100%',
      width: v / 21 * 100 + '%',
      borderRadius: 9999,
      transformOrigin: 'left',
      animation: 'growx .8s var(--motion-ease) both',
      animationDelay: i * 50 + 'ms',
      background: 'linear-gradient(90deg,' + INK(0.12) + ',' + INK(i === 0 ? 0.95 : 0.55) + ')'
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold tabular",
    style: {
      width: 52,
      textAlign: 'right'
    }
  }, v, " t"))))), /*#__PURE__*/React.createElement(Sec, {
    title: "Rep range distribution",
    sub: "Working sets in each range."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      height: 44
    }
  }, REPS.map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: v,
      minWidth: 10,
      borderRadius: i === 0 ? '22px 6px 6px 22px' : i === 3 ? '6px 22px 22px 6px' : 6,
      background: 'linear-gradient(180deg,' + INK(i === 1 ? 0.85 : 0.4) + ',' + INK(i === 1 ? 0.5 : 0.14) + ')',
      transformOrigin: 'left',
      animation: 'growx .8s var(--motion-ease) both',
      animationDelay: i * 80 + 'ms'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 8,
      marginTop: 12
    }
  }, REPS.map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-body w-semibold tabular"
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, l, " reps \xB7 ", Math.round(v / 217 * 100), "%"))))));
}

/* ---- 2b: Flow (area + radar + donut) ---- */
function smooth(pts) {
  let d = 'M' + pts[0][0] + ',' + pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i],
      p1 = pts[i],
      p2 = pts[i + 1],
      p3 = pts[i + 2] || p2;
    d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6) + ',' + (p1[1] + (p2[1] - p0[1]) / 6) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6) + ',' + (p2[1] - (p3[1] - p1[1]) / 6) + ' ' + p2[0] + ',' + p2[1];
  }
  return d;
}
function ChartsB() {
  const [sel, setSel] = useState(7);
  const W = 358,
    H = 170,
    px = i => 46 + i * ((W - 62) / 7),
    py = v => 140 - v / 30 * 120;
  const pts = WEEKS.map((w, i) => [px(i), py(w[1])]);
  const line = smooth(pts);
  const area = line + ' L' + px(7) + ',150 L' + px(0) + ',150 Z';
  const [sx, sy] = pts[sel],
    bw = 108,
    bx = Math.max(40, Math.min(W - bw, sx - bw / 2));
  const AX = [['Chest', 8.8], ['Shoulders', 11.6], ['Triceps', 15.7], ['Biceps', 21], ['Back', 11.2], ['Glutes', 8.2], ['Quads', 10.7], ['Hamstrings', 2.3]];
  const cx = 179,
    cy = 150,
    Rr = 96,
    ang = i => -Math.PI / 2 + i / 8 * Math.PI * 2,
    rp = (i, f) => [cx + Math.cos(ang(i)) * Rr * f, cy + Math.sin(ang(i)) * Rr * f];
  const poly = AX.map(([n, v], i) => rp(i, Math.max(0.06, v / 24)).join(',')).join(' ');
  const total = 217;
  let acc = 0;
  const CIRC = 2 * Math.PI * 52;
  return /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Sec, {
    title: "Weekly volume",
    sub: "Working sets only \u2014 warm-ups excluded."
  }, /*#__PURE__*/React.createElement(Readout, {
    i: sel
  }), /*#__PURE__*/React.createElement("svg", {
    viewBox: '0 0 ' + W + ' ' + H,
    width: "100%",
    style: {
      display: 'block',
      marginTop: 22,
      overflow: 'visible'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "ar",
    x1: "0",
    x2: "0",
    y1: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#F6EEF0",
    stopOpacity: ".38"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#F6EEF0",
    stopOpacity: "0"
  }))), [0, 15, 30].map(v => /*#__PURE__*/React.createElement("g", {
    key: v
  }, /*#__PURE__*/React.createElement("line", {
    x1: "34",
    x2: W,
    y1: py(v),
    y2: py(v),
    stroke: "rgba(255,255,255,.1)",
    strokeDasharray: "2 5"
  }), /*#__PURE__*/React.createElement("text", {
    x: "0",
    y: py(v) + 4,
    fill: "#A6959A",
    fontSize: "11",
    fontWeight: "600",
    style: {
      fontVariantNumeric: 'tabular-nums'
    }
  }, v, " t"))), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: "url(#ar)",
    style: {
      animation: 'fadein 1s .3s both'
    }
  }), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: "#F6EEF0",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    pathLength: "1",
    strokeDasharray: "1",
    style: {
      animation: 'draw 1.2s var(--motion-ease) both'
    }
  }), /*#__PURE__*/React.createElement("line", {
    x1: sx,
    x2: sx,
    y1: "14",
    y2: "150",
    stroke: "rgba(246,238,240,.4)",
    strokeDasharray: "3 4"
  }), pts.map(([x, y], i) => /*#__PURE__*/React.createElement("g", {
    key: i,
    onClick: () => setSel(i),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: x,
    cy: y,
    r: "16",
    fill: "transparent"
  }), i === sel && /*#__PURE__*/React.createElement("circle", {
    cx: x,
    cy: y,
    r: "11",
    fill: "rgba(255,255,255,.18)",
    style: {
      animation: 'pulse 1.8s ease-in-out infinite',
      transformOrigin: x + 'px ' + y + 'px'
    }
  }), /*#__PURE__*/React.createElement("circle", {
    cx: x,
    cy: y,
    r: i === sel ? 5.5 : 3.2,
    fill: i === sel ? '#fff' : '#2A0A18',
    stroke: "#F6EEF0",
    strokeWidth: "2"
  }))), /*#__PURE__*/React.createElement("g", {
    transform: 'translate(' + bx + ',-12)'
  }, /*#__PURE__*/React.createElement("rect", {
    width: bw,
    height: "26",
    rx: "13",
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("text", {
    x: bw / 2,
    y: "17.5",
    textAnchor: "middle",
    fill: "#1A0610",
    fontSize: "13",
    fontWeight: "600"
  }, WEEKS[sel][1], " t \xB7 ", WEEKS[sel][0])), WEEKS.map(([l], i) => (i % 2 === 1 || i === 7) && /*#__PURE__*/React.createElement("text", {
    key: l,
    x: px(i),
    y: "168",
    textAnchor: "middle",
    fill: i === sel ? '#F6EEF0' : '#A6959A',
    fontSize: "11",
    fontWeight: "600"
  }, l)))), /*#__PURE__*/React.createElement(Sec, {
    title: "Muscle balance",
    sub: "Volume by muscle group, last 4 weeks."
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 358 300",
    width: "100%",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
    id: "rg"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#F6EEF0",
    stopOpacity: ".12"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#F6EEF0",
    stopOpacity: ".42"
  }))), [0.25, 0.5, 0.75, 1].map(f => /*#__PURE__*/React.createElement("polygon", {
    key: f,
    points: AX.map((_, i) => rp(i, f).join(',')).join(' '),
    fill: "none",
    stroke: "rgba(255,255,255,.12)"
  })), AX.map((_, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: cx,
    y1: cy,
    x2: rp(i, 1)[0],
    y2: rp(i, 1)[1],
    stroke: "rgba(255,255,255,.1)"
  })), /*#__PURE__*/React.createElement("polygon", {
    points: poly,
    fill: "url(#rg)",
    stroke: "#F6EEF0",
    strokeWidth: "2",
    strokeLinejoin: "round",
    style: {
      animation: 'fadein .9s both',
      transformOrigin: cx + 'px ' + cy + 'px'
    }
  }), AX.map(([n, v], i) => {
    const [x, y] = rp(i, Math.max(0.06, v / 24));
    const [lx, ly] = rp(i, 1.2);
    const a = lx < cx - 10 ? 'end' : lx > cx + 10 ? 'start' : 'middle';
    return /*#__PURE__*/React.createElement("g", {
      key: n
    }, /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: "4",
      fill: "#fff"
    }), /*#__PURE__*/React.createElement("text", {
      x: lx,
      y: ly - 2,
      textAnchor: a,
      fill: "#D9C7CD",
      fontSize: "12"
    }, n), /*#__PURE__*/React.createElement("text", {
      x: lx,
      y: ly + 12,
      textAnchor: a,
      fill: "#F6EEF0",
      fontSize: "12",
      fontWeight: "600"
    }, v, " t"));
  }))), /*#__PURE__*/React.createElement(Sec, {
    title: "Rep range distribution",
    sub: "Working sets in each range."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 130 130",
    width: "136",
    height: "136",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("g", {
    transform: "rotate(-90 65 65)"
  }, REPS.map(([l, v], i) => {
    const len = v / total * CIRC,
      gap = 4,
      o = acc;
    acc += len;
    return /*#__PURE__*/React.createElement("circle", {
      key: l,
      cx: "65",
      cy: "65",
      r: "52",
      fill: "none",
      stroke: "#F6EEF0",
      strokeOpacity: [0.4, 0.95, 0.6, 0.25][i],
      strokeWidth: "14",
      strokeLinecap: "round",
      strokeDasharray: Math.max(1, len - gap) + ' ' + CIRC,
      strokeDashoffset: -o - gap / 2,
      style: {
        animation: 'fadein .8s both',
        animationDelay: i * 120 + 'ms'
      }
    });
  })), /*#__PURE__*/React.createElement("text", {
    x: "65",
    y: "64",
    textAnchor: "middle",
    fill: "#F6EEF0",
    fontSize: "26",
    fontWeight: "600"
  }, "217"), /*#__PURE__*/React.createElement("text", {
    x: "65",
    y: "82",
    textAnchor: "middle",
    fill: "#A6959A",
    fontSize: "11",
    fontWeight: "600"
  }, "SETS")), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, REPS.map(([l, v], i) => /*#__PURE__*/React.createElement("li", {
    key: l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 9999,
      background: INK([0.4, 0.95, 0.6, 0.25][i])
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      flex: 1,
      color: 'var(--c-ink-secondary)'
    }
  }, l, " reps"), /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold tabular"
  }, v)))))));
}

/* ---- 2c: Blocks & vessels ---- */
function ChartsC() {
  const [sel, setSel] = useState(7);
  const ROWS = 15;
  return /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Sec, {
    title: "Weekly volume",
    sub: "Each block is 2 t of working volume."
  }, /*#__PURE__*/React.createElement(Readout, {
    i: sel
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 14
    }
  }, WEEKS.map(([l, v], i) => {
    const n = v / 2;
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      type: "button",
      onClick: () => setSel(i),
      "aria-label": l + ' ' + v + ' t',
      style: {
        flex: 1,
        background: 'none',
        border: 0,
        padding: 0,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column-reverse',
        gap: 3
      }
    }, Array.from({
      length: ROWS
    }, (_, r) => {
      const fill = Math.max(0, Math.min(1, n - r));
      return /*#__PURE__*/React.createElement("span", {
        key: r,
        style: {
          height: 9,
          borderRadius: 3,
          background: fill > 0 ? i === sel ? '#fff' : INK(0.55) : INK(0.07),
          opacity: fill > 0 ? 0.35 + 0.65 * fill : 1,
          boxShadow: fill > 0 && i === sel ? '0 0 10px rgba(255,255,255,.45)' : 'none',
          animation: fill > 0 ? 'pop .4s var(--motion-ease) both' : 'none',
          animationDelay: i * 40 + r * 25 + 'ms'
        }
      });
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8
    }
  }, WEEKS.map(([l], i) => /*#__PURE__*/React.createElement("span", {
    key: l,
    className: "t-micro",
    style: {
      flex: 1,
      textAlign: 'center',
      letterSpacing: 0,
      textTransform: 'none',
      color: i === sel ? 'var(--c-ink)' : 'var(--c-ink-tertiary)'
    }
  }, l.split(' ')[0])))), /*#__PURE__*/React.createElement(Sec, {
    title: "Volume by muscle group",
    sub: "Last 4 weeks \u2014 fuller means more."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 8
    }
  }, MUSCLE.map(([n, v], i) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      position: 'relative',
      height: 104,
      borderRadius: 16,
      overflow: 'hidden',
      background: 'var(--c-glass-inset)',
      border: '1px solid var(--c-glass-inset-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: v / 21 * 100 + '%',
      background: 'linear-gradient(180deg,' + INK(0.36) + ',' + INK(0.08) + ')',
      borderTop: '1px solid ' + INK(0.6),
      transformOrigin: 'bottom',
      animation: 'grow .9s var(--motion-ease) both',
      animationDelay: i * 70 + 'ms'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '10px 10px',
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "t-body w-semibold tabular"
  }, v, " t")))))), /*#__PURE__*/React.createElement(Sec, {
    title: "Rep range distribution",
    sub: "Working sets in each range."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 10
    }
  }, REPS.map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-body w-semibold tabular",
    style: {
      marginBottom: 8
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 130,
      borderRadius: 9999,
      overflow: 'hidden',
      background: 'var(--c-glass-inset)',
      border: '1px solid var(--c-glass-inset-border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: Math.max(6, v / 131 * 100) + '%',
      borderRadius: 9999,
      background: 'linear-gradient(180deg,' + INK(i === 1 ? 0.95 : 0.5) + ',' + INK(i === 1 ? 0.45 : 0.15) + ')',
      transformOrigin: 'bottom',
      animation: 'grow .9s var(--motion-ease) both',
      animationDelay: i * 90 + 'ms'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "t-label",
    style: {
      marginTop: 8,
      color: 'var(--c-ink-tertiary)'
    }
  }, l))))));
}
Object.assign(window, {
  ChartsA,
  ChartsB,
  ChartsC
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "explorations/charts.jsx", error: String((e && e.message) || e) }); }

// explorations/pickers.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Backdrop() {
  const row = (n, w, r) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '28px 1fr 1fr 44px',
      alignItems: 'center',
      gap: 12,
      padding: '14px 8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold",
    style: {
      textAlign: 'center',
      color: 'var(--c-ink-secondary)'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "t-title",
    style: {
      textAlign: 'center'
    }
  }, w, /*#__PURE__*/React.createElement("small", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, " kg")), /*#__PURE__*/React.createElement("span", {
    className: "t-title",
    style: {
      textAlign: 'center'
    }
  }, r, /*#__PURE__*/React.createElement("small", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, " reps")), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 9999,
      border: '1px solid var(--c-glass-border)',
      justifySelf: 'center'
    }
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -24,
      filter: 'blur(7px)',
      background: 'linear-gradient(180deg,#5A1230 0%,#2A0A18 22%,#0A0507 55%),#0A0507'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '70px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "kw-glass",
    style: {
      padding: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-title"
  }, "Pull"), /*#__PURE__*/React.createElement("div", {
    className: "t-label",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, "3 exercises \xB7 0 of 12 sets \xB7 18:42")), /*#__PURE__*/React.createElement("span", {
    className: "kw-btn kw-btn--primary"
  }, "Finish")), /*#__PURE__*/React.createElement("div", {
    className: "kw-glass",
    style: {
      padding: 16,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "t-body w-semibold"
  }, "Wide-Grip Lat Pulldown"), /*#__PURE__*/React.createElement("div", {
    className: "t-micro",
    style: {
      color: 'var(--c-ink-tertiary)',
      marginTop: 2
    }
  }, "Cable"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, row(1, 65, 8), row(2, 65, 8), row(3, 65, 8)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(10,5,7,.5)'
    }
  }));
}
const sheetBase = {
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  background: 'linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.03)),rgba(34,12,22,.94)',
  WebkitBackdropFilter: 'blur(24px) saturate(140%)',
  backdropFilter: 'blur(24px) saturate(140%)',
  borderTop: '1px solid var(--c-glass-border)',
  borderRadius: '48px 48px 0 0',
  boxShadow: 'var(--shadow-sheet)'
};
function Handle() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '12px 0 4px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 9999,
      background: 'rgba(246,238,240,.25)'
    }
  }));
}
function StepTrack({
  steps,
  step,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "kw-track",
    style: {
      width: 'fit-content',
      margin: '0 auto'
    }
  }, steps.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    type: "button",
    "aria-selected": s === step,
    onClick: () => onChange(s),
    className: "tabular",
    style: {
      height: 32,
      minWidth: 56,
      flex: 'none',
      padding: '0 14px'
    }
  }, fmt(s))));
}
// Option A — refined wheel
function WheelSheet({
  title,
  unit,
  min,
  max,
  steps,
  initial
}) {
  const [step, setStep] = useState(steps ? steps[0] : 1);
  const items = useMemo(() => makeItems(min, max, step), [min, max, step]);
  const nearest = (arr, v) => arr.reduce((b, x, i) => Math.abs(x - v) < Math.abs(arr[b] - v) ? i : b, 0);
  const w = useWheel({
    count: items.length,
    size: 44,
    initial: nearest(items, initial)
  });
  const cur = useRef(initial);
  cur.current = items[w.idx];
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    w.go(nearest(items, cur.current), true);
  }, [step]);
  const H = 220,
    C = H / 2;
  const lo = Math.max(0, w.idx - 4),
    hi = Math.min(items.length - 1, w.idx + 4);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...sheetBase,
      paddingBottom: 34
    }
  }, /*#__PURE__*/React.createElement(Handle, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '4px 20px 12px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-link",
    style: {
      color: 'var(--c-ink-secondary)',
      fontWeight: 400,
      textDecoration: 'none'
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-btn kw-btn--primary",
    style: {
      height: 36,
      padding: '0 18px',
      fontSize: 15
    }
  }, "Done")), steps && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement(StepTrack, {
    steps: steps,
    step: step,
    onChange: setStep
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({}, w.bind, {
    style: {
      position: 'relative',
      height: H,
      overflow: 'hidden',
      touchAction: 'none',
      cursor: 'grab',
      userSelect: 'none',
      WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%)',
      maskImage: 'linear-gradient(180deg,transparent 0,#000 30%,#000 70%,transparent 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: C - 22,
      height: 44,
      borderRadius: 16,
      background: 'var(--c-glass)',
      border: '1px solid var(--c-glass-border)'
    }
  }), items.slice(lo, hi + 1).map((v, k) => {
    const i = lo + k,
      d = (i * 44 - w.off) / 44,
      t = Math.min(1, Math.abs(d) / 2.5);
    return /*#__PURE__*/React.createElement("div", {
      key: v,
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: C - 22 + i * 44 - w.off,
        height: 44,
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'center',
        gap: 6,
        lineHeight: '44px',
        opacity: 1 - t * 0.78,
        transform: 'scale(' + (1 - t * 0.2) + ')',
        color: 'var(--c-ink)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "tabular w-semibold",
      style: {
        fontSize: 22 + Math.round((1 - t) * 8),
        letterSpacing: '-.02em'
      }
    }, fmt(v)), /*#__PURE__*/React.createElement("span", {
      className: "t-label",
      style: {
        color: 'var(--c-ink-secondary)'
      }
    }, unit));
  }))));
}
// Option B — ruler dial + stepper
function RulerSheet({
  title,
  unit,
  min,
  max,
  steps,
  initial,
  last,
  target
}) {
  const [step, setStep] = useState(steps ? steps[0] : 1);
  const items = useMemo(() => makeItems(min, max, step), [min, max, step]);
  const nearest = (arr, v) => arr.reduce((b, x, i) => Math.abs(x - v) < Math.abs(arr[b] - v) ? i : b, 0);
  const TICK = 14;
  const w = useWheel({
    count: items.length,
    size: TICK,
    initial: nearest(items, initial),
    axis: 'x'
  });
  const cur = useRef(initial);
  cur.current = items[w.idx];
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    w.go(nearest(items, cur.current), true);
  }, [step]);
  const val = items[w.idx],
    delta = Math.round((val - last) * 10) / 10;
  const W = 358,
    C = W / 2,
    span = Math.ceil(C / TICK) + 2;
  const lo = Math.max(0, w.idx - span),
    hi = Math.min(items.length - 1, w.idx + span);
  const circ = {
    width: 52,
    height: 52,
    borderRadius: 9999,
    border: '1px solid var(--c-glass-border)',
    background: 'var(--c-glass)',
    color: 'var(--c-ink)',
    fontSize: 26,
    fontFamily: 'inherit',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...sheetBase,
      paddingBottom: 34
    }
  }, /*#__PURE__*/React.createElement(Handle, null), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '4px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-micro",
    style: {
      color: 'var(--c-ink-tertiary)'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: circ,
    "aria-label": "Decrease",
    onClick: () => w.go(w.idx - 1)
  }, "\u2212"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-display tabular"
  }, fmt(val)), /*#__PURE__*/React.createElement("span", {
    className: "t-body",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, unit)), /*#__PURE__*/React.createElement("span", {
    className: "kw-static",
    style: {
      height: 26,
      marginTop: 6,
      color: delta === 0 ? 'var(--c-ink-secondary)' : 'var(--c-ink)'
    }
  }, delta === 0 ? 'Same as last' : (delta > 0 ? '+' : '−') + fmt(Math.abs(delta)) + ' vs last')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: circ,
    "aria-label": "Increase",
    onClick: () => w.go(w.idx + 1)
  }, "+")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({}, w.bind, {
    style: {
      position: 'relative',
      width: W,
      height: 74,
      overflow: 'hidden',
      touchAction: 'none',
      cursor: 'grab',
      userSelect: 'none',
      borderRadius: 16,
      background: 'var(--c-glass-inset)',
      border: '1px solid var(--c-glass-inset-border)',
      WebkitMaskImage: 'linear-gradient(90deg,transparent 0,#000 18%,#000 82%,transparent 100%)',
      maskImage: 'linear-gradient(90deg,transparent 0,#000 18%,#000 82%,transparent 100%)'
    }
  }), items.slice(lo, hi + 1).map((v, k) => {
    const i = lo + k,
      un = step >= 5 ? 10 : 5,
      major = Math.abs(v / un - Math.round(v / un)) < 1e-6,
      x = C + i * TICK - w.off;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: 'absolute',
        left: x - 1,
        top: 0,
        width: 2
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        width: 2,
        height: major ? 26 : 14,
        borderRadius: 2,
        background: 'var(--c-ink)',
        opacity: major ? 0.7 : 0.3
      }
    }), major && /*#__PURE__*/React.createElement("div", {
      className: "t-micro tabular",
      style: {
        position: 'absolute',
        top: 44,
        left: -20,
        width: 42,
        textAlign: 'center',
        letterSpacing: 0,
        color: 'var(--c-ink-tertiary)'
      }
    }, fmt(v)));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: C - 1.5,
      top: 4,
      width: 3,
      height: 44,
      borderRadius: 3,
      background: '#fff',
      boxShadow: '0 0 14px rgba(255,255,255,.55)'
    }
  }))), steps && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement(StepTrack, {
    steps: steps,
    step: step,
    onChange: setStep
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'center',
      padding: '14px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-pill kw-pill--sm",
    onClick: () => w.go(nearest(items, last))
  }, "Last ", fmt(last)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-pill kw-pill--sm",
    onClick: () => w.go(nearest(items, target))
  }, "Target ", fmt(target))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '18px 16px 0'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-btn kw-btn--secondary",
    style: {
      flex: '0 0 112px'
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-btn kw-btn--primary kw-btn--full",
    style: {
      height: 44
    }
  }, "Set ", fmt(val), " ", unit)));
}
Object.assign(window, {
  Backdrop,
  WheelSheet,
  RulerSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "explorations/pickers.jsx", error: String((e && e.message) || e) }); }

// explorations/shared.jsx
try { (() => {
const {
  useState,
  useRef,
  useMemo,
  useEffect
} = React;
function useWheel({
  count,
  size,
  initial,
  axis = 'y'
}) {
  const [off, setOff] = useState(initial * size);
  const offR = useRef(off),
    raf = useRef(0),
    drag = useRef(null),
    tmr = useRef(0);
  const set = v => {
    offR.current = v;
    setOff(v);
  };
  const max = (count - 1) * size;
  const snapIdx = o => Math.max(0, Math.min(count - 1, Math.round(o / size)));
  const animate = (to, ms = 300) => {
    cancelAnimationFrame(raf.current);
    const from = offR.current,
      t0 = performance.now();
    const tick = t => {
      const p = Math.min(1, (t - t0) / ms),
        e = 1 - Math.pow(1 - p, 3);
      set(from + (to - from) * e);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  const go = (i, instant) => {
    const to = Math.max(0, Math.min(count - 1, i)) * size;
    instant ? set(to) : animate(to);
  };
  const pos = e => axis === 'y' ? e.clientY : e.clientX;
  const onPointerDown = e => {
    cancelAnimationFrame(raf.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pos(e);
    drag.current = {
      p,
      o: offR.current,
      lp: p,
      lt: performance.now(),
      v: 0
    };
  };
  const onPointerMove = e => {
    const d = drag.current;
    if (!d) return;
    const p = pos(e),
      now = performance.now(),
      dt = Math.max(1, now - d.lt);
    d.v = d.v * 0.6 + (d.lp - p) / dt * 0.4;
    d.lp = p;
    d.lt = now;
    let n = d.o - (p - d.p);
    if (n < 0) n *= 0.5;else if (n > max) n = max + (n - max) * 0.5;
    set(n);
  };
  const end = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    animate(snapIdx(offR.current + d.v * 220) * size, 340);
  };
  const onWheel = e => {
    cancelAnimationFrame(raf.current);
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    set(Math.max(0, Math.min(max, offR.current + d)));
    clearTimeout(tmr.current);
    tmr.current = setTimeout(() => animate(snapIdx(offR.current) * size, 200), 80);
  };
  return {
    off,
    idx: snapIdx(off),
    go,
    bind: {
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
      onWheel
    }
  };
}
const fmt = v => Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10);
function makeItems(min, max, step) {
  const a = [],
    inv = 1 / step;
  for (let v = min; v <= max + 1e-9; v += step) a.push(Math.round(v * inv) / inv);
  return a;
}
function Frame({
  x,
  y,
  w = 390,
  h,
  id,
  label,
  children,
  bg = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: x,
      top: y
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 12,
      width: w
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: '#fff',
      color: '#1A0610',
      fontWeight: 600,
      fontSize: 12,
      borderRadius: 9999,
      padding: '3px 10px'
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#F6EEF0',
      fontWeight: 600,
      fontSize: 15
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: w,
      height: h,
      borderRadius: 44,
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,.16)',
      background: bg ? 'linear-gradient(180deg,#5A1230 0%,#2A0A18 22%,#0A0507 55%),#0A0507' : undefined,
      transform: 'translateZ(0)'
    }
  }, children));
}
Object.assign(window, {
  useWheel,
  fmt,
  makeItems,
  Frame
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "explorations/shared.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/App.jsx
try { (() => {
function App() {
  const {
    TabBar,
    ResumePill,
    Avatar,
    EmptyState
  } = window.KunWorkoutsDesignSystem_151dac;
  const [tab, setTab] = React.useState('today');
  const [session, setSession] = React.useState(null); // { split, startedAt }
  const [view, setView] = React.useState('tabs'); // 'tabs' | 'workout'
  const start = split => {
    setSession({
      split,
      startedAt: Date.now()
    });
    setView('workout');
  };
  const finish = () => {
    setSession(null);
    setView('tabs');
    setTab('today');
  };
  const inWorkout = view === 'workout' && session;
  const pad = {
    Today: 'today',
    History: 'history',
    Progress: 'progress',
    Settings: 'settings'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "phone"
  }, /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    key: inWorkout ? 'w' : tab
  }, /*#__PURE__*/React.createElement("header", {
    className: "hdr"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-micro",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, "KUN WORKOUTS"), /*#__PURE__*/React.createElement(Avatar, {
    profile: {
      display_name: 'Kun'
    },
    size: 32
  })), inWorkout ? /*#__PURE__*/React.createElement(WorkoutScreen, {
    split: session.split,
    startedAt: session.startedAt,
    onFinish: finish
  }) : tab === 'today' ? /*#__PURE__*/React.createElement(TodayScreen, {
    onStart: start,
    active: !!session,
    onOpenCommunity: () => setTab('social')
  }) : tab === 'social' ? /*#__PURE__*/React.createElement(CommunityScreen, null) : /*#__PURE__*/React.createElement(EmptyState, {
    icon: "Wrench",
    title: {
      history: 'History',
      progress: 'Progress',
      settings: 'Settings'
    }[tab],
    body: "Not recreated in this kit \u2014 Today, the live session and Community are."
  })), session && !inWorkout && /*#__PURE__*/React.createElement(ResumePill, {
    splitName: session.split,
    currentExercise: "Lat Pulldown",
    elapsed: "12m",
    onResume: () => setView('workout')
  }), !inWorkout && /*#__PURE__*/React.createElement(TabBar, {
    current: tab,
    onChange: t => {
      setTab(t);
      setView('tabs');
    },
    workoutActive: !!session,
    badges: {
      social: 2
    }
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/CommunityScreen.jsx
try { (() => {
function CommunityScreen() {
  const {
    SegmentedPills,
    SegmentedTrack,
    FeedItem,
    FeedGroup,
    NewItemsPill,
    EmptyState,
    IconButton,
    PrimaryButton
  } = window.KunWorkoutsDesignSystem_151dac;
  const [section, setSection] = React.useState('feed');
  const [scope, setScope] = React.useState('global');
  const [reacted, setReacted] = React.useState({});
  const react = k => setReacted(r => ({
    ...r,
    [k]: !r[k]
  }));
  const A = n => ({
    display_name: n
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(SegmentedPills, {
    size: "sm",
    ariaLabel: "Community section",
    value: section,
    onChange: setSection,
    options: [{
      value: 'feed',
      label: 'Feed'
    }, {
      value: 'week',
      label: 'Week'
    }, {
      value: 'board',
      label: 'Board'
    }, {
      value: 'challenges',
      label: 'Challenges'
    }]
  })), /*#__PURE__*/React.createElement(IconButton, {
    icon: "UserRound",
    label: "Friends"
  })), section === 'feed' ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(SegmentedTrack, {
    ariaLabel: "Feed scope",
    value: scope,
    onChange: setScope,
    options: [{
      value: 'global',
      label: 'Everyone'
    }, {
      value: 'friends',
      label: 'Friends'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(NewItemsPill, {
    count: 2
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'pr',
      reaction_count: 3 + (reacted.a ? 1 : 0)
    },
    actor: A('Maya'),
    headline: "Maya set a Weight PR on Deadlift",
    detail: "140 kg \xD7 3",
    timestamp: "2h",
    reacted: !!reacted.a,
    onReact: () => react('a')
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'streak',
      reaction_count: 5 + (reacted.b ? 1 : 0)
    },
    actor: A('Ari'),
    headline: "Ari is on an 8-week streak",
    timestamp: "4h",
    reacted: !!reacted.b,
    onReact: () => react('b')
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'workout',
      reaction_count: 0
    },
    actor: A('Jo'),
    headline: "Jo finished Legs",
    timestamp: "5h",
    reacted: !!reacted.c,
    onReact: () => react('c')
  }), /*#__PURE__*/React.createElement(FeedGroup, {
    icon: "Dumbbell",
    headline: "3 friends trained today",
    actors: [A('Maya'), A('Jo'), A('Sam')],
    timestamp: "1d"
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'challenge_created'
    },
    actor: A('Sam'),
    headline: "Sam challenged you to beat their Bench PR",
    timestamp: "1d",
    action: /*#__PURE__*/React.createElement(PrimaryButton, {
      style: {
        height: 36,
        padding: '0 20px',
        fontSize: 13
      }
    }, "Accept")
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'workout_milestone',
      reaction_count: 1
    },
    actor: A('Lena'),
    headline: "Lena logged her 100th workout",
    timestamp: "2d",
    onReact: () => {}
  }))) : /*#__PURE__*/React.createElement(EmptyState, {
    icon: "Wrench",
    title: section[0].toUpperCase() + section.slice(1),
    body: "Not recreated in this kit \u2014 the Feed is."
  }));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/CommunityScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/TodayScreen.jsx
try { (() => {
const PLANS = {
  Push: [['Seated Chest Press', '62.5 kg × 8-10'], ['Overhead Press', '40 kg × 6-8'], ['Triceps Pushdown', '27.5 kg × 10-12'], ['Lateral Raise', '10 kg × 12-15']],
  Pull: [['Lat Pulldown', '57.5 kg × 8-10'], ['Seated Cable Row', '52.5 kg × 8-10'], ['Face Pull', '22.5 kg × 12-15'], ['Hammer Curl', '14 kg × 8-12']],
  Legs: [['Back Squat', '90 kg × 5-6'], ['Romanian Deadlift', '80 kg × 8'], ['Leg Curl', '40 kg × 10-12']],
  Upper: [['Incline Press', '30 kg × 8-10'], ['Chest-Supported Row', '45 kg × 8-10'], ['Cable Curl', '20 kg × 10-12']],
  Lower: [['Leg Press', '140 kg × 10'], ['Hip Thrust', '80 kg × 8-10'], ['Calf Raise', '60 kg × 12-15']]
};
function TodayScreen({
  onStart,
  active,
  onOpenCommunity
}) {
  const {
    SegmentedPills,
    GlassCard,
    PrimaryCircleButton,
    SecondaryButton,
    TextLink,
    StatBlock,
    WeekStrip,
    PRHighlight,
    FeedItem,
    UndoToast,
    Icon
  } = window.KunWorkoutsDesignSystem_151dac;
  const [split, setSplit] = React.useState('Pull');
  const [plan, setPlan] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const items = plan && plan.split === split ? plan.items : PLANS[split];
  const shown = items.slice(0, 3),
    hidden = items.length - shown.length;
  const remove = i => {
    const removed = items[i];
    setPlan({
      split,
      items: items.filter((_, k) => k !== i)
    });
    setToast({
      msg: removed[0] + ' removed',
      undo: () => {
        setPlan({
          split,
          items
        });
        setToast(null);
      }
    });
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(null), 5000);
  };
  const now = Date.now(),
    d = new Date(now),
    dow = (d.getDay() + 6) % 7;
  const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow).getTime();
  const days = Array.from({
    length: 7
  }, (_, i) => ({
    date: mon + i * 86400000,
    trained: i < dow && i % 2 === 0
  }));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SegmentedPills, {
    className: "",
    ariaLabel: "Training split",
    value: split,
    onChange: setSplit,
    options: Object.keys(PLANS).map(s => ({
      value: s,
      label: s
    }))
  }), /*#__PURE__*/React.createElement(GlassCard, {
    variant: "hero",
    blur: true,
    style: {
      marginTop: 16,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "t-micro",
    style: {
      margin: 0,
      color: 'var(--c-ink-tertiary)'
    }
  }, "Next workout"), /*#__PURE__*/React.createElement("h1", {
    className: "t-display",
    style: {
      margin: '4px 0 0'
    }
  }, split), /*#__PURE__*/React.createElement("p", {
    className: "t-label tabular",
    style: {
      margin: '8px 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, items.length, " exercises \xB7 ", items.length * 3, " sets \xB7 ~", items.length * 11, " min")), /*#__PURE__*/React.createElement(PrimaryCircleButton, {
    label: 'Start ' + split,
    size: 88,
    disabled: active || !items.length,
    onClick: () => onStart(split)
  })), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: '20px 0 0',
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, shown.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: it[0]
  }, /*#__PURE__*/React.createElement(GlassCard, {
    variant: "inset",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 4px 8px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-body",
    style: {
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, it[0]), /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold tabular",
    style: {
      color: 'var(--c-ink-secondary)'
    }
  }, it[1]), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-iconbtn",
    style: {
      color: 'var(--c-ink-tertiary)'
    },
    "aria-label": 'Remove ' + it[0],
    onClick: () => remove(i)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "X",
    size: 16,
    strokeWidth: 2.4
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-textbtn",
    style: {
      marginLeft: -8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ListChecks",
    size: 15,
    strokeWidth: 2.2
  }), hidden > 0 ? 'Edit plan · ' + hidden + ' more' : 'Edit plan'))), /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      marginTop: 16,
      padding: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "t-micro",
    style: {
      margin: 0,
      color: 'var(--c-ink-tertiary)'
    }
  }, "Last session"), /*#__PURE__*/React.createElement("p", {
    className: "t-label tabular",
    style: {
      margin: '4px 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, "Mon \xB7 52m \xB7 18 sets \xB7 6,808 kg")), /*#__PURE__*/React.createElement(SecondaryButton, {
    icon: "RotateCcw",
    style: {
      padding: '0 16px'
    }
  }, "Repeat")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(WeekStrip, {
    days: days,
    today: now
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: 2,
    label: "This week"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "8w",
    label: "Streak",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: 26,
    label: "Total",
    align: "center"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(PRHighlight, null, "Weight PR \xB7 Seated Chest Press \xB7 62.5 kg \xB7 +2.5 kg")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    disabled: active,
    onClick: () => onStart('Empty')
  }, "Start empty workout")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "t-micro",
    style: {
      margin: 0,
      color: 'var(--c-ink-tertiary)'
    }
  }, "Activity"), /*#__PURE__*/React.createElement(TextLink, {
    onClick: onOpenCommunity
  }, "See all")), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'pr',
      reaction_count: 2
    },
    actor: {
      display_name: 'Maya'
    },
    headline: "Maya set a Weight PR on Deadlift",
    detail: "140 kg \xD7 3",
    timestamp: "2h",
    onReact: () => {}
  }), /*#__PURE__*/React.createElement(FeedItem, {
    event: {
      event_type: 'workout',
      reaction_count: 0
    },
    actor: {
      display_name: 'Jo'
    },
    headline: "Jo finished Legs",
    timestamp: "3h",
    onReact: () => {}
  })), toast && /*#__PURE__*/React.createElement(UndoToast, {
    message: toast.msg,
    onUndo: toast.undo
  }));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/TodayScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/WorkoutScreen.jsx
try { (() => {
const SESSION = {
  Pull: [['Lat Pulldown', 'Cable', '57.5 kg × 8–10', 57.5, 9], ['Seated Cable Row', 'Cable', '52.5 kg × 8–10', 52.5, 9], ['Hammer Curl', 'Dumbbell', '14 kg × 8–12', 14, 10]],
  Push: [['Seated Chest Press', 'Machine', '62.5 kg × 8–10', 62.5, 9], ['Overhead Press', 'Barbell', '40 kg × 6–8', 40, 7]],
  Legs: [['Back Squat', 'Barbell', '90 kg × 5–6', 90, 5], ['Leg Curl', 'Machine', '40 kg × 10–12', 40, 11]]
};
function WorkoutScreen({
  split,
  startedAt,
  onFinish
}) {
  const {
    GlassCard,
    PrimaryButton,
    SecondaryButton,
    TextLink,
    ExerciseCard,
    BottomSheet,
    SheetAction,
    UndoToast,
    Icon
  } = window.KunWorkoutsDesignSystem_151dac;
  const base = SESSION[split] || SESSION.Pull;
  const [sets, setSets] = React.useState(() => base.map((e, ei) => [0, 1, 2].map(n => ({
    id: ei * 10 + n,
    completed: false,
    weightKg: e[3],
    reps: e[4],
    type: 'working'
  }))));
  const [skipped, setSkipped] = React.useState([]);
  const [menu, setMenu] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const [rest, setRest] = React.useState(0);
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const t = setInterval(() => {
      setNow(Date.now());
      setRest(r => Math.max(0, r - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const toggle = (ei, id) => setSets(all => all.map((row, i) => i !== ei ? row : row.map(s => {
    if (s.id !== id) return s;
    if (!s.completed) setRest(120);
    return {
      ...s,
      completed: !s.completed
    };
  })));
  const addSet = ei => setSets(all => all.map((row, i) => i !== ei ? row : [...row, {
    id: Date.now(),
    completed: false,
    weightKg: row[row.length - 1].weightKg,
    reps: row[row.length - 1].reps,
    type: 'working'
  }]));
  const skip = ei => {
    setSkipped(s => [...s, ei]);
    setMenu(null);
    setToast({
      msg: base[ei][0] + ' skipped',
      undo: () => {
        setSkipped(s => s.filter(x => x !== ei));
        setToast(null);
      }
    });
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(null), 5000);
  };
  const done = sets.flat().filter(s => s.completed).length,
    total = sets.flat().length;
  const el = Math.max(0, now - startedAt) + 12 * 60000,
    mm = Math.floor(el / 60000),
    ss = Math.floor(el / 1000) % 60;
  const fmt = n => (n < 10 ? '0' : '') + n;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(GlassCard, {
    className: "kw-blur",
    style: {
      position: 'sticky',
      top: 8,
      zIndex: 20,
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "t-title",
    style: {
      margin: 0
    }
  }, split === 'Empty' ? 'Workout' : split), /*#__PURE__*/React.createElement("p", {
    className: "t-label tabular",
    style: {
      margin: '2px 0 0',
      color: 'var(--c-ink-secondary)'
    }
  }, base.length - skipped.length, " exercises \xB7 ", done, " of ", total, " sets \xB7 ", mm, ":", fmt(ss))), /*#__PURE__*/React.createElement(PrimaryButton, {
    onClick: onFinish
  }, "Finish")), rest > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "t-label w-semibold tabular",
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--c-done)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "Timer",
    size: 15,
    strokeWidth: 2.2
  }), "Rest ", Math.floor(rest / 60), ":", fmt(rest % 60)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-textbtn",
    onClick: () => setRest(r => Math.max(0, r - 15))
  }, "\u221215"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-textbtn",
    onClick: () => setRest(r => r + 15)
  }, "+15"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-textbtn",
    style: {
      color: 'var(--c-ink)'
    },
    onClick: () => setRest(0)
  }, "Skip"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, base.map((e, ei) => /*#__PURE__*/React.createElement(ExerciseCard, {
    key: e[0],
    exercise: {
      name: e[0],
      equipment: e[1]
    },
    skipped: skipped.includes(ei),
    prevLine: e[3] + ' kg × ' + e[4] + ' · ' + e[4] + ' · ' + (e[4] - 1),
    targetLine: e[2],
    sets: sets[ei].map((s, i) => ({
      id: s.id,
      number: i + 1,
      set: s,
      weightLabel: String(s.weightKg),
      repsLabel: String(s.reps),
      onToggleComplete: () => toggle(ei, s.id),
      onOpenMenu: () => {}
    })),
    onAddSet: () => addSet(ei),
    onOpenMenu: () => setMenu(ei),
    onSkip: () => skip(ei),
    onRestore: () => setSkipped(s => s.filter(x => x !== ei))
  }))), /*#__PURE__*/React.createElement(SecondaryButton, {
    full: true,
    icon: "Plus",
    style: {
      marginTop: 16
    }
  }, "Add exercise"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "kw-textbtn",
    style: {
      marginLeft: -8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "StickyNote",
    size: 15,
    strokeWidth: 2.2
  }), "Add notes"), /*#__PURE__*/React.createElement(TextLink, {
    onClick: onFinish
  }, "Cancel workout")), /*#__PURE__*/React.createElement(BottomSheet, {
    open: menu != null,
    onClose: () => setMenu(null),
    title: menu != null ? base[menu][0] : '',
    description: "Skip costs you nothing. Remove deletes any sets logged for it."
  }, /*#__PURE__*/React.createElement(SheetAction, {
    icon: "SkipForward",
    label: "Skip",
    hint: "Collapses the card. No effect on streak or volume.",
    onClick: () => skip(menu)
  }), /*#__PURE__*/React.createElement(SheetAction, {
    icon: "Repeat",
    label: "Replace exercise"
  }), /*#__PURE__*/React.createElement(SheetAction, {
    icon: "Trash2",
    tone: "danger",
    label: "Remove from workout",
    hint: "Deletes the exercise and any sets logged for it.",
    onClick: () => skip(menu)
  })), toast && /*#__PURE__*/React.createElement(UndoToast, {
    message: toast.msg,
    onUndo: toast.undo,
    bottom: 24
  }));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/WorkoutScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.PrimaryButton = __ds_scope.PrimaryButton;

__ds_ns.PrimaryCircleButton = __ds_scope.PrimaryCircleButton;

__ds_ns.SecondaryButton = __ds_scope.SecondaryButton;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.GlassCard = __ds_scope.GlassCard;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.PRBadge = __ds_scope.PRBadge;

__ds_ns.PRHighlight = __ds_scope.PRHighlight;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.WeekStrip = __ds_scope.WeekStrip;

__ds_ns.FeedGroup = __ds_scope.FeedGroup;

__ds_ns.FeedItem = __ds_scope.FeedItem;

__ds_ns.NewItemsPill = __ds_scope.NewItemsPill;

__ds_ns.ResumePill = __ds_scope.ResumePill;

__ds_ns.TabBar = __ds_scope.TabBar;

__ds_ns.BottomSheet = __ds_scope.BottomSheet;

__ds_ns.SheetAction = __ds_scope.SheetAction;

__ds_ns.UndoToast = __ds_scope.UndoToast;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.SegmentedPills = __ds_scope.SegmentedPills;

__ds_ns.SegmentedTrack = __ds_scope.SegmentedTrack;

__ds_ns.StaticPill = __ds_scope.StaticPill;

__ds_ns.ExerciseCard = __ds_scope.ExerciseCard;

__ds_ns.SetRow = __ds_scope.SetRow;

__ds_ns.SetRowHeader = __ds_scope.SetRowHeader;

})();
