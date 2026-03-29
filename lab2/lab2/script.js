if (!window.localStorage) {
  window.localStorage = (function() {
    return {
      getItem: function(key) {
        const name = key + "=";
        const decodedCookie = decodeURIComponent(document.cookie);//بنفك أي encoding
        const ca = decodedCookie.split(';');
        for (let i = 0; i < ca.length; i++) {
          let c = ca[i].trim();
          if (c.indexOf(name) === 0) 
            return 
            c.substring(name.length, c.length);// نرجع القيمة بتاعته
        }
        return null;
      },
      setItem: function(key, value) {
        const d = new Date();   // بنحدد تاريخ انتهاء الكوكي (سنة قدام)
        d.setTime(d.getTime() + (365 * 24 * 60 * 60 * 1000));
        document.cookie = key + "=" + value + ";expires=" + d.toUTCString() + ";path=/";
      },
      removeItem: function(key) {
        document.cookie = key + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      },
      clear: function() {
        const cookies = document.cookie.split(";");
        for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i];
          const eqPos = cookie.indexOf("=");
          const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
          this.removeItem(name.trim());
        }
      }
    };
  })();
}