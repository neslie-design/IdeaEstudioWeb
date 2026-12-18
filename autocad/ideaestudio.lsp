;; Comandos de IdeaEstudio para AutoCAD para Mac.
;; Todos los comandos empiezan con IE para no chocar con los de AutoCAD.

(setq *ie-version* "0.1.0")

;; IEVERSION: confirma que el archivo esta cargado.
(defun c:IEVERSION ()
  (princ (strcat "\nIdeaEstudio " *ie-version*))
  (princ)
)

(princ "\nIdeaEstudio cargado. Escribe IEVERSION para comprobarlo.")
(princ)
