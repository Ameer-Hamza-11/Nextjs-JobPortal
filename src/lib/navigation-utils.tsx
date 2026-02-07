export const normalizedPath = (url: string): string => {
    const clean = url.split("?")[0].split("#")[0];
  
    if (clean.length > 1 && clean.endsWith("/")) {
      return clean.slice(0, -1);
    }
  
    return clean;
  };

export const isLinkActive = (pathname: string,href: string, exact= false )=>{
    const current = normalizedPath(pathname)
    const target = normalizedPath(href)

    if(exact) return  current === target;

    return current === target || current.startsWith(target + "/")

}