import {formatTime} from "../utils/formatData";

export function MusicDuration ({duration}) {
    return  <div className="duration">
        <span className={`text-gray-600 `}>{formatTime(duration)}</span>
    </div>
}