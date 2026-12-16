import { writeFile, mkdir } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const images = [
  {
    file: "cover.jpg",
    url: "https://scontent-atl3-1.xx.fbcdn.net/v/t39.30808-6/471392187_598819835970557_8259909098456922820_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s1200x1200&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=74vSE62K6RcQ7kNvwH9s0ht&_nc_oc=AdodSl1kBwe4yn8nxxy8TMAWjjGJNlVemb3yGBa167fQwDH4UxP6daGIv-J1raX7pxs&_nc_zt=23&_nc_ht=scontent-atl3-1.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQUOwl5K9hI39g3ZP-7O5WtjBK0HSD3qfxdGFFAzk7b_Eg&oe=6B28AD27",
  },
  {
    file: "shop-1.jpg",
    url: "https://scontent-atl3-2.xx.fbcdn.net/v/t39.30808-6/711695700_1009593271559876_2814752357156510866_n.jpg?stp=c0.167.1542.1542a_dst-jpg_tt6&cstp=mx1542x1542&ctp=s1080x1080&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=8a6525&_nc_ohc=VkYNCs2BpH0Q7kNvwEB1_p9&_nc_oc=AdoUouA2EhMavocxtwYjAzRuluhkF6UkoR9oz3vOorTrOzcURB0y2eVO1jS901nx1AE&_nc_zt=23&_nc_ht=scontent-atl3-2.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQU7nl8kymJXZqIfKk3U6VWtSgAOt3Lw8ZlCk22mhfTwow&oe=6B2876B9",
  },
  {
    file: "shop-2.jpg",
    url: "https://scontent-atl3-1.xx.fbcdn.net/v/t39.30808-6/629275496_917082077477663_1272829824456573684_n.jpg?stp=c0.363.900.900a_dst-jpg_tt6&cstp=mx900x900&ctp=s1080x1080&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=8a6525&_nc_ohc=mRvN3uWLvloQ7kNvwG_mps7&_nc_oc=AdqGJmY026egxpKxCgEh0_tGFCW7A6s7qTXgUGyWKvInNo-vCy0xzbfDUTY014qUqlA&_nc_zt=23&_nc_ht=scontent-atl3-1.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQX09-p6fIRq8-j6agT4Dt4iopVYpFh10C4_OAn3TL1RSQ&oe=6B289969",
  },
  {
    file: "shop-3.jpg",
    url: "https://scontent-atl3-1.xx.fbcdn.net/v/t39.30808-6/627651216_917082024144335_5911007821316205408_n.jpg?stp=c0.363.900.900a_dst-jpg_tt6&cstp=mx900x900&ctp=s1080x1080&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=8a6525&_nc_ohc=mTO-bxZqsf4Q7kNvwEuOo0Y&_nc_oc=AdpltTQX6kczs4JN3cynPZzD7uDJ6dUU1S0YdZY9UyV6Q-UPkwP0cBssXph8VTuHui4&_nc_zt=23&_nc_ht=scontent-atl3-1.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQWm3Ta-nf-YE0Tf3TuPyaNrofAL0JmLxWfqYT36IbOHSQ&oe=6B28963A",
  },
  {
    file: "shop-4.jpg",
    url: "https://scontent-atl3-1.xx.fbcdn.net/v/t39.30808-6/630636601_917081960811008_1327137557026929334_n.jpg?stp=c0.363.900.900a_dst-jpg_tt6&cstp=mx900x900&ctp=s1080x1080&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=8a6525&_nc_ohc=awYyjnVVmD0Q7kNvwHPHr9E&_nc_oc=Adr3MDdSEofp8NLpTN2FAinkJXHUhHQ5cvjjbfbXCjYReJo-eL21mqF9Tn_NJwfihj8&_nc_zt=23&_nc_ht=scontent-atl3-1.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQUYzA0xop65cHM6xboIuiasDa7iTDHJvQm0xiKkQPeJyw&oe=6B2888DF",
  },
  {
    file: "shop-5.jpg",
    url: "https://scontent-atl3-2.xx.fbcdn.net/v/t39.30808-6/621830071_908141315038406_5583256158024258517_n.jpg?stp=c0.71.864.864a_dst-jpg_tt6&cstp=mx864x864&ctp=s1080x1080&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=8a6525&_nc_ohc=16RSi-UF63QQ7kNvwEV80wJ&_nc_oc=Adp0u7DTSON8XL_cJuPylFPZkkWYi0kpM-eyXQGd_rEotwpZzVqJ4c0Dd2rIqCxM5tE&_nc_zt=23&_nc_ht=scontent-atl3-2.xx&_nc_gid=URwvjpf3X8VZpfrx-QH5kQ&_nc_ss=7b389&oh=00_AQXFJKXolW2nE31WOQIgJ4FEIitGqcClrFRBwqKdghJslw&oe=6B287CA6",
  },
];

await mkdir("../zerdali/public", { recursive: true });

for (const img of images) {
  try {
    const res = await fetch(img.url, { headers: { "User-Agent": UA } });
    if (!res.ok) {
      console.log(img.file, "FAILED status", res.status);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile("../zerdali/public/" + img.file, buf);
    console.log(img.file, "saved", buf.length, "bytes");
  } catch (e) {
    console.log(img.file, "ERROR", e.message);
  }
}