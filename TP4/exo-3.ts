type UseStateReturn<T> = [T | undefined, (value: T) => void];

function useState<T>(initialValue?: T): UseStateReturn<T> {
    let value: T | undefined = initialValue;
    function setValue(newValue: T): void {
        value = newValue;
    }
    return [value, setValue];
}

const form = document.querySelector<HTMLFormElement>(".my-form");

const inputs = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(".my-inputs");

const [loading, setLoading] = useState(false);

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        setLoading(true);
        console.log("form submitted");
    });
}

const CONFIG = {
    apiKey: "my-api-key",
    production: true,
    port: 8080
} as const;

type ConfigType = typeof CONFIG;

function getConfigValue<KeyType extends keyof ConfigType>(key: KeyType): ConfigType[KeyType] {
    return CONFIG[key];
}

const isProd = getConfigValue("production");
const port = getConfigValue("port");