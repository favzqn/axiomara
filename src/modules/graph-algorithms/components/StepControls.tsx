import { Button } from '@/components/ui/button'
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from 'lucide-react'

interface StepControlsProps {
  current: number
  total: number
  playing: boolean
  onReset: () => void
  onPrev: () => void
  onPlayPause: () => void
  onNext: () => void
}

export default function StepControls({ current, total, playing, onReset, onPrev, onPlayPause, onNext }: StepControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="xs" onClick={onReset} disabled={current === 0}>
        <RotateCcw className="size-3" />
      </Button>
      <Button variant="outline" size="xs" onClick={onPrev} disabled={current === 0}>
        <SkipBack className="size-3" />
      </Button>
      <Button variant={playing ? 'destructive' : 'default'} size="xs" onClick={onPlayPause}>
        {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      </Button>
      <Button variant="outline" size="xs" onClick={onNext} disabled={current >= total - 1}>
        <SkipForward className="size-3" />
      </Button>
      <span className="ml-2 text-xs text-muted-foreground font-mono">
        Step {current + 1} / {total}
      </span>
    </div>
  )
}
