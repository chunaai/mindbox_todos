import { useEffect } from "react";

const useFavicon = () => {
  useEffect(() => {
    const src =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAPFBMVEVHcEw5ql05ql05ql05ql05ql05ql05ql05ql0rp1QepE03qlw1qVu+4Mfn9Oqf0a3///9Ir2jP6NZiuXw7NXdjAAAACXRSTlMASrHkjP/K8vhjKenhAAAAkklEQVR4Ac2SwQ7DIAhA0RU7QBW7///X0Xaph8luTfYOvoQXTgIAIT4mxADGgg6L7aFLgOTHCKsfV3jeF4kJhZhN+dSIVGojKaq1cT81IlctrAftIxqbrdRNX0ybqolNIyKRDQlzv9TzFQVV7ZF8TE2zKP8Ta92jqZtk1xVRmOVL9/1n8mP6fZoQ/cs0QpqlZHtv2ukWOvwWeQ4AAAAASUVORK5CYII=";

    const favicon = document.querySelector(
      'link[rel="icon"]'
    ) as HTMLLinkElement;

    const updateFavicon = () => {
      if (src && favicon) favicon.href = src;
    };

    updateFavicon();
  }, []);
};

export default useFavicon;
