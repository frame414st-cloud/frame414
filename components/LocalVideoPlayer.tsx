
import React, { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { getFileUrl } from '../services/storageService';

interface Props {
  url: string;
  width?: string | number;
  height?: string | number;
  controls?: boolean;
  light?: boolean | string;
  playing?: boolean;
  muted?: boolean;
  loop?: boolean;
  onReady?: () => void;
  className?: string;
}

const LocalVideoPlayer: React.FC<Props> = ({ url, ...props }) => {
  const [resolvedUrl, setResolvedUrl] = useState<string>(url);

  useEffect(() => {
    let isMounted = true;
    let objectUrl: string | null = null;

    const resolve = async () => {
      if (url.startsWith('local-file://')) {
        const id = url.replace('local-file://', '');
        const blobUrl = await getFileUrl(id);
        if (isMounted && blobUrl) {
          objectUrl = blobUrl;
          setResolvedUrl(blobUrl);
        }
      } else {
        setResolvedUrl(url);
      }
    };

    resolve();

    return () => {
      isMounted = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [url]);

  return <ReactPlayer url={resolvedUrl} {...props} />;
};

export default LocalVideoPlayer;
