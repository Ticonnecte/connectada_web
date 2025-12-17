class LocalStorageService {
    private ls: Storage = window.localStorage;
  
    setItem(key: string, value: any): boolean {
      value = JSON.stringify(value);
      this.ls.setItem(key, value);
      return true;
    }
  
    // getItem<T>(key: string): T | null {
    //   const value = this.ls.getItem(key);
    //   try {
    //     return value ? JSON.parse(value) as T : null;
    //   } catch (e) {
    //     return null;
    //   }
    // }
  
    getItem(key: string): Record<string, any> | string | any | null{
        const value = this.ls.getItem(key);
        try {
            return value ? JSON.parse(value) : null;
        } catch (e) {
            return null;
        }
    }  

    contains(key: string): boolean {
      return this.ls.getItem(key) !== null;
    }
  
    removeItem(key: string): boolean {
      this.ls.removeItem(key);
      return true;
    }
  
    clear(): boolean {
      this.ls.clear();
      return true;
    }

    getConfig = (key : string) : any | null => {
        let config = this.getItem("config")
        if (config !== null)  {
          return config[key]
        }
        else  {
          return null
        }
      }
      
  }
  
  export default new LocalStorageService()
  