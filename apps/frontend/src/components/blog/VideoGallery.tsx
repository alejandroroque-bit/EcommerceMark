import { getLatestVideos } from "@/lib/youtube";

export default async function VideoGallery() {
  const videos = await getLatestVideos(9);

  if (videos.length === 0) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1245px] grid-cols-1 gap-[25px] px-5 py-10 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <a
            key={v.videoId}
            href={`https://youtube.com/watch?v=${v.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col border border-[#ddd] no-underline transition-shadow hover:shadow-lg"
          >
            <div
              className="flex h-[200px] items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${v.thumbnail})` }}
            >
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-2 border-[#FF6720] bg-white/80 text-[20px] text-[#FF6720] transition-transform hover:scale-110">
                <span className="ml-[3px]">▶</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3
                className="m-0 mb-[15px] text-[22px] font-medium leading-[100%] text-black"
                style={{
                  fontFamily: "Kanit, sans-serif",
                  fontWeight: 500,
                  fontStyle: "normal",
                }}
              >
                {v.title}
              </h3>
              {v.published && (
                <div className="mb-5 text-[14px] text-[#888]">{v.published}</div>
              )}
              <div className="mt-auto">
                <span
                  className="inline-block border-b-2 border-[#FF6720] text-[14px] font-extrabold uppercase text-[#FF6720] no-underline"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                    fontSize: 15,
                    lineHeight: "100%",
                  }}
                >
                  Ver en YouTube
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
