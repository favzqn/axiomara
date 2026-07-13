import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSetsStore } from '@/modules/sets/store'
import { Plus, Trash2, Pencil, Check, X } from 'lucide-react'

export default function SetEditor() {
  const { namedSets, addSet, removeSet, updateSet } = useSetsStore()
  const [name, setName] = useState('')
  const [elements, setElements] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editElements, setEditElements] = useState('')

  const handleAdd = () => {
    if (!name.trim() || !elements.trim()) return
    const parsed = elements.split(',').map((e) => e.trim()).filter(Boolean)
    addSet(name.trim(), parsed)
    setName('')
    setElements('')
  }

  const startEdit = (id: string, currentName: string, currentElements: string[]) => {
    setEditingId(id)
    setEditName(currentName)
    setEditElements(currentElements.join(', '))
  }

  const saveEdit = (id: string) => {
    const parsed = editElements.split(',').map((e) => e.trim()).filter(Boolean)
    updateSet(id, editName.trim(), parsed)
    setEditingId(null)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Create Set</h3>
      <div className="space-y-2">
        <Input
          placeholder="Set name (e.g. A)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-9 text-sm"
        />
        <Input
          placeholder="Elements, comma-separated (e.g. 1, 2, 3)"
          value={elements}
          onChange={(e) => setElements(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="h-9 text-sm"
        />
        <Button onClick={handleAdd} size="sm" className="w-full">
          <Plus className="size-4" />
          Add Set
        </Button>
      </div>

      {namedSets.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Sets</h3>
          <div className="space-y-1.5">
            {namedSets.map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2"
              >
                {editingId === s.id ? (
                  <>
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="h-7 w-16 text-xs"
                    />
                    <Input
                      value={editElements}
                      onChange={(e) => setEditElements(e.target.value)}
                      className="h-7 flex-1 text-xs font-mono"
                    />
                    <Button variant="ghost" size="icon" className="size-7" onClick={() => saveEdit(s.id)}>
                      <Check className="size-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="size-7" onClick={() => setEditingId(null)}>
                      <X className="size-3" />
                    </Button>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-xs font-semibold text-accent">{s.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {'{' + s.elements.join(', ') + '}'}
                    </span>
                    <div className="ml-auto flex gap-0.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        onClick={() => startEdit(s.id, s.name, s.elements)}
                      >
                        <Pencil className="size-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 text-destructive"
                        onClick={() => removeSet(s.id)}
                      >
                        <Trash2 className="size-3" />
                      </Button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
