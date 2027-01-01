export default function remarkBlogComponents() {
  return (tree) => {
    transformChildren(tree);
  };
}

function transformChildren(parent) {
  if (!Array.isArray(parent.children)) return;

  const transformed = [];

  for (const node of parent.children) {
    transformChildren(node);

    // 1. 이미지 + 캡션
    if (
      node.type === "paragraph" &&
      node.children?.length === 1 &&
      node.children[0].type === "image" &&
      node.children[0].title
    ) {
      const image = node.children[0];

      transformed.push({
        type: "figure",
        data: {
          hName: "figure",
        },
        children: [
          image,
          {
            type: "paragraph",
            data: {
              hName: "figcaption",
            },
            children: [
              {
                type: "text",
                value: image.title,
              },
            ],
          },
        ],
      });

      continue;
    }

    // 2. YouTube 영상 삽입
    if (
      node.type === "paragraph" &&
      node.children?.length === 2 &&
      node.children[0].type === "text" &&
      node.children[0].value === "@" &&
      node.children[1].type === "link" &&
      node.children[1].children?.length === 1 &&
      node.children[1].children[0].type === "text" &&
      node.children[1].children[0].value === "youtube"
    ) {
      const videoId = node.children[1].url;

      if (/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
        transformed.push({
          type: "youtubeEmbed",
          data: {
            hName: "div",
            hProperties: {
              className: ["youtube-embed"],
            },
          },
          children: [
            {
              type: "youtubeIframe",
              data: {
                hName: "iframe",
                hProperties: {
                  src: `https://www.youtube-nocookie.com/embed/${videoId}`,
                  title: "YouTube video player",
                  loading: "lazy",
                  allow:
                    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                  referrerPolicy:
                    "strict-origin-when-cross-origin",
                  allowFullScreen: true,
                },
              },
              children: [],
            },
          ],
        });

        continue;
      }
    }

    transformed.push(node);
  }

  parent.children = transformed;
}