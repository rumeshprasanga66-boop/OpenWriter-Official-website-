import { a as access } from "./U42ECMND-CpGP6a5I.mjs";
import { g2 as mergeProps, eV as createSignal, hi as untrack } from "./entry-server.mjs";
function createControllableSignal(props) {
  const [uncontrolledSignal, setUncontrolledSignal] = createSignal(props.initialValue);
  const isControlled = () => props.value?.() !== void 0;
  const value = () => isControlled() ? props.value?.() : uncontrolledSignal();
  const setValue = (next) => {
    return untrack(() => {
      let nextValue;
      if (typeof next === "function") {
        nextValue = next(value());
      } else {
        nextValue = next;
      }
      if (!Object.is(nextValue, value())) {
        if (!isControlled()) {
          setUncontrolledSignal(nextValue);
        }
        props.onChange?.(nextValue);
      }
      return nextValue;
    });
  };
  return [value, setValue];
}
var controllableSignal_default = createControllableSignal;
var createList = (props) => {
  const defaultedProps = mergeProps({
    initialActive: null,
    orientation: "vertical",
    loop: true,
    textDirection: "ltr",
    handleTab: true,
    vimMode: false,
    vimKeys: {
      up: "k",
      down: "j",
      right: "l",
      left: "h"
    }
  }, props);
  const [active, setActive] = controllableSignal_default({
    initialValue: defaultedProps.initialActive,
    onChange: defaultedProps.onActiveChange
  });
  const nextKeys = () => {
    const vimKeys = access(defaultedProps.vimKeys);
    let arrowKey;
    let vimKey;
    if (access(defaultedProps.orientation) === "vertical") {
      arrowKey = "arrowdown";
      vimKey = vimKeys.down;
    } else if (access(defaultedProps.textDirection) === "ltr") {
      arrowKey = "arrowright";
      vimKey = vimKeys.right;
    } else {
      arrowKey = "arrowleft";
      vimKey = vimKeys.left;
    }
    return access(defaultedProps.vimMode) ? [arrowKey, vimKey] : [arrowKey];
  };
  const previousKeys = () => {
    const vimKeys = access(defaultedProps.vimKeys);
    let arrowKey;
    let vimKey;
    if (access(defaultedProps.orientation) === "vertical") {
      arrowKey = "arrowup";
      vimKey = vimKeys.up;
    } else if (access(defaultedProps.textDirection) === "ltr") {
      arrowKey = "arrowleft";
      vimKey = vimKeys.left;
    } else {
      arrowKey = "arrowright";
      vimKey = vimKeys.right;
    }
    return access(defaultedProps.vimMode) ? [arrowKey, vimKey] : [arrowKey];
  };
  const onKeyDown = (event) => {
    const eventKey = event.key.toLowerCase();
    const _items = access(defaultedProps.items);
    if (_items.length === 0) return;
    const _itemCount = _items.length;
    const _active = active();
    const _activeIndex = _active !== null ? _items.indexOf(_active) : null;
    if (nextKeys().includes(eventKey)) {
      event.preventDefault();
      if (_activeIndex === _itemCount - 1) {
        if (access(defaultedProps.loop)) {
          setActive(() => _items[0]);
        }
      } else {
        setActive(() => _items[_activeIndex !== null ? _activeIndex + 1 : 0]);
      }
    } else if (previousKeys().includes(eventKey)) {
      event.preventDefault();
      if (_activeIndex === 0) {
        if (access(defaultedProps.loop)) {
          setActive(() => _items[_itemCount - 1]);
        }
      } else {
        setActive(() => _items[_activeIndex !== null ? _activeIndex - 1 : _itemCount - 1]);
      }
    } else if (eventKey === "home") {
      event.preventDefault();
      setActive(() => _items[0]);
    } else if (eventKey === "end") {
      event.preventDefault();
      setActive(() => _items[_itemCount - 1]);
    } else if (access(defaultedProps.handleTab) && _activeIndex !== null) {
      if (eventKey === "tab" && !event.shiftKey && _activeIndex < _itemCount - 1) {
        event.preventDefault();
        setActive(() => _items[_activeIndex + 1]);
      }
      if (eventKey === "tab" && event.shiftKey && _activeIndex > 0) {
        event.preventDefault();
        setActive(() => _items[_activeIndex - 1]);
      }
    }
  };
  return {
    active,
    setActive,
    onKeyDown
  };
};
var list_default = createList;
export {
  list_default as l
};
